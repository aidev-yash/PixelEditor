'use client';

import { type ReactNode } from 'react';
import { downloadBlob } from '@/lib/download';
import { addSuffix, formatBytes, formatDelta, replaceExtension } from '@/lib/format';
import { FORMAT_EXTENSION, FORMAT_LABEL } from '@/lib/image/encode';
import type { OutputFormat, ProcessRequest } from '@/lib/image/types';
import { LimitCheck } from './LimitCheck';
import { ExtraMenu } from './ExtraMenu';
import { BeforeAfter } from './ImagePreview';
import { DropZone } from './DropZone';
import { CautionNotice, ErrorNotice } from './ErrorNotice';
import { LocalBadge, WorkspacePanel } from './WorkspacePanel';
import { useEdit, useObjectUrl, type useSingleImage } from './useImageTool';

export function PhotoEditor({ source, request, kind, issue, limitKb, children }: {
  source: ReturnType<typeof useSingleImage>;
  request: ProcessRequest | null;
  kind: 'resize' | 'compress';
  issue?: string;
  limitKb?: number;
  children: ReactNode;
}) {
  const { image, loading, error, load, clear } = source;
  const edit = useEdit(request);
  const result = edit?.result;
  const resultUrl = useObjectUrl(result?.blob ?? null);
  const limitLabel = limitKb === 2000 ? '2 MB' : limitKb + ' KB';
  const label = kind === 'resize' ? 'Image resizer' : 'Image compressor';
  const parent = kind === 'resize' ? 'image-resizer' : 'image-compressor';
  if (!image) {
    return (
      <WorkspacePanel label={limitKb ? limitLabel + ' limit' : label} status={<LocalBadge />}>
        <DropZone onFiles={load} label={limitKb ? 'Choose a photo to check and compress' : 'Drop an image to ' + kind} disabled={loading} />
        {loading && <p role="status">Reading image…</p>}
        {error && <ErrorNotice message={error} />}
      </WorkspacePanel>
    );
  }

  const { facts, file } = image;
  const budget = request?.targetBytes;
  const bytes = result?.blob.size;
  const missed = budget !== undefined && bytes !== undefined && bytes > budget;
  const mime = result?.type as OutputFormat | undefined;
  const dims = result ? result.width + '×' + result.height : '';
  const filename = mime ? addSuffix(replaceExtension(file.name, FORMAT_EXTENSION[mime]),
    kind === 'resize' ? '-' + dims : '-compressed') : '';
  const ready = result && !loading && !missed && !issue;
  const pending = request && !edit;
  const delta = result ? formatDelta(facts.bytes, result.bytes) : '';
  const alreadyFits = kind === 'compress' && budget !== undefined && facts.bytes <= budget && request?.format === 'source';
  const status = loading ? 'Reading…' : pending ? 'Working…' : missed ? 'Over limit'
    : issue || edit?.error ? 'Check settings' : !result ? 'Original size'
    : alreadyFits && !limitKb ? 'Original already fits' : budget !== undefined ? 'Under ' + (limitKb ? limitLabel : ((budget + 1) / 1000) + ' KB')
    : formatBytes(result.bytes) + (delta ? ' · ' + delta : '');

  return (
    <section aria-label={label} className="photo-editor border border-rule bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-rule px-3 text-sm">
        <span className="min-w-0 truncate font-medium" title={file.name}>{file.name}</span>
        <div className="flex shrink-0 items-center gap-2">
          <DropZone compact label="Change photo" onFiles={load} disabled={loading} />
          <button type="button" onClick={clear} className="min-h-11 px-1 text-ink-muted hover:underline">Clear</button>
        </div>
      </div>
      {(error || issue || edit?.error) && <ErrorNotice message={error || issue || edit?.error || ''} />}
      <div className="edit-grid">
        <div className="edit-preview">
          <BeforeAfter key={image.url} beforeSrc={image.url} afterSrc={result ? resultUrl : null}
            alt={file.name} beforeMeta={facts.width + '×' + facts.height + ' · ' + formatBytes(facts.bytes)}
            afterMeta={result ? dims + ' · ' + formatBytes(result.bytes) : undefined} />
        </div>
        <div className="edit-settings">
          {limitKb !== undefined && budget !== undefined && (
            <div className="border-b border-rule pb-2 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <strong>Under {limitLabel}</strong>
                <span className="text-xs text-ink-muted">Original {formatBytes(facts.bytes)}</span>
              </div>
              <p className="mt-1 text-xs">
                {bytes === undefined ? 'Limit applies to the final file.' : missed
                  ? 'Reduce by at least ' + (bytes - budget).toLocaleString('en-US') + ' more bytes.'
                  : (budget + 1 - bytes).toLocaleString('en-US') + ' bytes below the limit.'}
              </p>
            </div>
          )}
          {children}
          {limitKb ? <LimitCheck kb={limitKb} result={result} /> : <ExtraMenu parent={parent} />}
          {alreadyFits && !!limitKb && <p className="text-xs text-ink-muted">Original already fits. Saving is optional.</p>}
          {request?.format === 'image/jpeg' && facts.hasAlpha !== false &&
            <CautionNotice message="JPG replaces transparent areas with white." />}
          {result && (result.width > facts.width || result.height > facts.height) && <CautionNotice message="Enlarging can make the photo look soft." />}
          {missed && <CautionNotice message={'Over the limit at ' + bytes.toLocaleString('en-US') +
            ' bytes. ' + (limitKb ? (request?.allowDownscale ? 'Try JPG for a photo or crop unused space.' :
              'Allow smaller dimensions if the form permits it, or try a different format.') : request?.allowDownscale ? 'Raise the limit or try another format.' :
            'Allow smaller dimensions or raise the limit.')} />}
          {result && !missed && result.bytes > facts.bytes && <CautionNotice message="This file is larger than the original." />}
        </div>
      </div>
      <div className="edit-result">
        <div role="status" aria-atomic="true" className="min-w-0 text-sm">
          <p className="font-medium">{status}</p>
          <p className="text-xs text-ink-muted">
            {result ? (budget !== undefined ? result.bytes.toLocaleString('en-US') + ' bytes · ' : '') +
              (result.downscaled ? 'Reduced to ' : '') + dims +
              (kind === 'compress' && result.quality ? ' · Q' + Math.round(result.quality * 100) : '')
              : !request && !issue ? 'Change a setting to resize' : 'On this device'}
          </p>
        </div>
        <button type="button" disabled={!ready} className="min-h-11 shrink-0 bg-ink px-4 text-sm font-medium text-paper disabled:opacity-50"
          onClick={() => { if (ready && result) downloadBlob(result.blob, filename); }}>
          Download{mime ? ' ' + FORMAT_LABEL[mime] : ''}
        </button>
      </div>
    </section>
  );
}
