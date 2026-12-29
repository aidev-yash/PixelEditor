import { withJpegDensity } from './jpegDensity';
import { releaseCanvas } from './canvas';
import { decodeImage, probeAlpha, sniffType } from './decode';
import { encode, encodeToTarget, isLossy, resolveSourceFormat } from './encode';
import { applyOrientation, computeTargetSize, drawPadded, drawResized, normaliseCrop } from './resize';
import { ImageError, type ImageFacts, type ProcessRequest, type ProcessResult } from './types';

/**
 * The single processing entry point. It runs unchanged on the main thread and
 * inside the Web Worker, because every canvas call goes through the helpers in
 * canvas.ts. No part of this file touches the network.
 */

/** Beyond this the browser tends to fail allocation rather than return a canvas. */
const MAX_PIXELS = 100_000_000;

export async function inspect(file: Blob): Promise<ImageFacts> {
  const detectedType = await sniffType(file);
  const decoded = await decodeImage(file);
  try {
    return {
      width: decoded.width,
      height: decoded.height,
      bytes: file.size,
      reportedType: file.type || '',
      detectedType,
      hasAlpha: await probeAlpha(file, detectedType),
    };
  } finally {
    decoded.close();
  }
}

export async function runProcess(request: ProcessRequest): Promise<ProcessResult> {
  const decoded = await decodeImage(request.file);

  try {
    const sourceWidth = decoded.width;
    const sourceHeight = decoded.height;

    if (sourceWidth * sourceHeight > MAX_PIXELS) {
      throw new ImageError(
        'This image is larger than 100 megapixels, which is more than a browser canvas can hold. Try a smaller copy.',
      );
    }

    const crop = normaliseCrop(request.crop, sourceWidth, sourceHeight);
    const detectedType = await sniffType(request.file);
    const format =
      request.format === 'source'
        ? resolveSourceFormat(detectedType ?? request.file.type)
        : request.format;

    // JPEG has no alpha channel, so transparent pixels must be flattened onto
    // a solid colour or they come out black.
    const background = format === 'image/jpeg' ? request.background || '#ffffff' : undefined;

    const base = computeTargetSize(crop.width, crop.height, request.resize);
    if (![base.width, base.height].every(n => Number.isSafeInteger(n) && n > 0) ||
        base.width * base.height > MAX_PIXELS || Math.max(base.width, base.height) > 32767) {
      throw new ImageError('This output is too large. Reduce the width or height.');
    }
    let width = base.width;
    let height = base.height;
    let downscaled = false;
    let attempt = 0;

    for (;;) {
      const resizedCanvas = request.padToFit && format === 'image/jpeg'
        ? drawPadded(decoded.source, crop, width, height)
        : drawResized(decoded.source, crop, width, height, background);
      const canvas = applyOrientation(
        resizedCanvas,
        {
          rotate: request.rotate,
          flipHorizontal: request.flipHorizontal,
          flipVertical: request.flipVertical,
        },
        background,
      );

      const outputWidth = canvas.width;
      const outputHeight = canvas.height;

      const canShrink = request.allowDownscale && request.resize?.mode !== 'exact' &&
        attempt < 16 && Math.min(width, height) > 1 && Math.max(width, height) > 64;
      let blob: Blob;
      let quality: number | undefined;
      let targetMet: boolean | undefined;

      try {
        if (request.targetBytes !== undefined) {
          // Prefer legible pixels over the very lowest quality when resizing is allowed.
          const search = await encodeToTarget(canvas, format, request.targetBytes, 8,
            canShrink ? 0.45 : 0.05, request.jpegDpi ? 1 : 0.92);
          blob = search.blob;
          quality = isLossy(format) ? search.quality : undefined;
          targetMet = blob.size <= request.targetBytes;
        } else {
          blob = await encode(canvas, format, request.quality, request.lossless);
          quality = isLossy(format) ? request.quality : undefined;
        }
      } finally {
        releaseCanvas(canvas);
      }

      if (format === 'image/jpeg' && request.jpegDpi) {
        blob = await withJpegDensity(blob, request.jpegDpi);
        if (request.targetBytes !== undefined) targetMet = blob.size <= request.targetBytes;
      }

      if (targetMet !== false || !canShrink) {
        return {
          name: request.name,
          blob,
          type: blob.type,
          bytes: blob.size,
          width: outputWidth,
          height: outputHeight,
          sourceBytes: request.file.size,
          sourceWidth,
          sourceHeight,
          quality,
          targetMet,
          downscaled,
        };
      }

      // The byte target could not be reached by quality alone, and the caller
      // allowed shrinking, so step the dimensions down and try again.
      attempt += 1;
      downscaled = true;
      const scale = Math.pow(0.8, attempt);
      width = Math.max(1, Math.round(base.width * scale));
      height = Math.max(1, Math.round(base.height * scale));
    }
  } finally {
    decoded.close();
  }
}
