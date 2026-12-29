/** Only used on freshly encoded JPEGs, never on an original camera file. */
export async function withJpegDensity(blob: Blob, dpi: number) {
  const head = new Uint8Array(await blob.slice(0, 18).arrayBuffer());
  if (head[0] !== 255 || head[1] !== 216 || !Number.isInteger(dpi) || dpi < 1 || dpi > 65535) {
    throw new Error('Unable to write the requested JPEG density.');
  }
  const density = new Uint8Array([1, dpi >> 8, dpi & 255, dpi >> 8, dpi & 255]);
  if (head[2] === 255 && head[3] === 224 && String.fromCharCode(...head.slice(6, 11)) === 'JFIF\0') {
    return new Blob([blob.slice(0, 13), density, blob.slice(18)], { type: blob.type });
  }
  // JPEG encoders may omit the JFIF APP0 marker. Insert one immediately after SOI.
  return new Blob([blob.slice(0, 2), new Uint8Array([255, 224, 0, 16, 74, 70, 73, 70, 0, 1, 1]),
    density, new Uint8Array(2), blob.slice(2)], { type: blob.type });
}
