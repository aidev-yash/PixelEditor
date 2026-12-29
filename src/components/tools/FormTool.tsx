'use client';

import { useMemo, useState } from 'react';
import { downloadBlob } from '@/lib/download';
import { formatBytes } from '@/lib/format';
import type { ProcessRequest } from '@/lib/image/types';
import { DropZone } from './DropZone';
import { ErrorNotice } from './ErrorNotice';
import { BeforeAfter } from './ImagePreview';
import { NumberField } from './NumberField';
import { LocalBadge, WorkspacePanel } from './WorkspacePanel';
import { useEdit, useObjectUrl, useSingleImage } from './useImageTool';

export interface FormPreset {
  label: string;
  hint: string;
  width?: number;
  height?: number;
  min?: number;
  max?: number;
  dpi?: number;
  mode: 'pad' | 'crop' | 'check' | 'keep';
  filename?: string;
}

export function FormTool({ presets }: { presets: FormPreset[] }) {
  const source = useSingleImage();
  const [index, choose] = useState(0);
  const preset = presets[index];
  const options = (
    <div className="space-y-2">
      {presets.length > 1 ? (
        <label className="block text-sm font-medium">Choose a preset
          <select className="mt-1 block min-h-11 w-full border border-rule px-2"
            value={index} onChange={e => choose(Number(e.target.value))}>
            {presets.map((p, i) => <option key={p.label} value={i}>{p.label}</option>)}
          </select>
        </label>
      ) : <strong className="block text-sm">{preset.label}</strong>}
      <p className="text-sm text-ink-muted">{preset.hint}</p>
    </div>
  );
  const { image, loading, error, load, clear } = source;
  if (!image) return (
    <WorkspacePanel label="Photo settings" status={<LocalBadge />}>
      <div className="extra-workspace space-y-4">
        {options}
        <DropZone onFiles={load} disabled={loading} label={preset.mode === 'check' ? 'Check the original photo' : 'Choose an image to prepare'} />
        {loading && <p role="status">Reading image…</p>}
        {error && <ErrorNotice message={error} />}
      </div>
    </WorkspacePanel>
  );
  return (
    <section className="extra-workspace photo-editor border border-rule bg-surface" aria-label="Prepare your file">
      <div className="flex items-center justify-between gap-2 border-b border-rule px-3 text-sm">
        <span className="min-w-0 truncate">{image.file.name}</span>
        <div className="flex shrink-0 items-center gap-2">
          <DropZone compact label="Change photo" onFiles={load} disabled={loading} />
          <button type="button" onClick={clear} className="min-h-11 px-1 hover:underline">Clear</button>
        </div>
      </div>
      {error && <ErrorNotice message={error} />}
      <Editor key={index + image.url} preset={preset} image={image} disabled={loading || !!error}>
        {options}
      </Editor>
    </section>
  );
}

type Input = NonNullable<ReturnType<typeof useSingleImage>['image']>;
const valid = (n: number | null, min: number, max: number) =>
  n !== null && Number.isInteger(n) && n >= min && n <= max;

function Editor({ image, preset: p, disabled, children }: {
  image: Input; preset: FormPreset; disabled: boolean; children: React.ReactNode;
}) {
  const { file, facts: f } = image;
  const [w, setW] = useState<number | null>(p.width ?? f.width);
  const [h, setH] = useState<number | null>(p.height ?? f.height);
  const [max, setMax] = useState<number | null>(p.max ?? null);
  const [min, setMin] = useState<number | null>(p.min ?? 0);
  const [position, setPosition] = useState(50);
  const [zoom, setZoom] = useState(100);
  const [vertical, setVertical] = useState(50);
  const keep = p.mode === 'keep';
  const check = p.mode === 'check';
  const crop = p.mode === 'crop';
  const issue = !keep && (!valid(w, 1, 6000) || !valid(h, 1, 6000))
    ? 'Enter whole pixel dimensions from 1 to 6,000.'
    : p.max && (!valid(max, 1, 20000) || !valid(min, 0, 19999) || min! >= max!)
      ? 'Use whole KB values. The maximum must exceed the minimum and cannot exceed 20,000 KB.' : '';
  const request = useMemo<ProcessRequest | null>(() => {
    if (check || issue || !w || !h) return null;
    const scale = Math.min(f.width / w, f.height / h) * 100 / zoom;
    const width = Math.max(1, Math.round(w * scale));
    const height = Math.max(1, Math.round(h * scale));
    return {
      file, name: file.name, format: 'image/jpeg', quality: 0.93,
      resize: keep ? { mode: 'none' } : { mode: 'exact', width: w, height: h },
      crop: crop ? { x: (f.width - width) * position / 100, y: (f.height - height) * vertical / 100, width, height } : undefined,
      padToFit: p.mode === 'pad', jpegDpi: p.dpi, allowDownscale: keep,
      targetBytes: max ? max * 1000 - 1 : undefined,
    };
  }, [check, issue, w, h, file, keep, f, position, vertical, zoom, crop, p, max]);
  const edit = useEdit(request);
  const result = edit?.result;
  const url = useObjectUrl(result?.blob ?? null);
  const tooSmall = !!result && result.bytes < (min ?? 0) * 1000;
  const tooLarge = result?.targetMet === false;
  const ready = result && !tooLarge && !tooSmall && !disabled;
  const dimensions = (a: number, b: number) => a + ' × ' + b + ' px';
  const same = f.width === w && f.height === h;
  const status = disabled ? 'Check the selected file' : issue || edit?.error || (check ? (same ? 'Pixel dimensions match' : 'Different pixel dimensions')
    : !result ? 'Preparing JPG…' : tooSmall ? 'Below the minimum. Try a more detailed scan.'
    : tooLarge ? 'Above the limit. Check the required pixel dimensions.' : 'JPG ready');
  return (
    <>
      <div className="edit-grid">
        <div className="edit-settings">
          {children}
          {!keep && !check && <div className="grid grid-cols-2 gap-2">
            <NumberField label="Width" suffix="px" value={w} onChange={setW} min={1} max={6000} />
            <NumberField label="Height" suffix="px" value={h} onChange={setH} min={1} max={6000} />
          </div>}
          {p.max && <div className="grid grid-cols-2 gap-2">
            <NumberField label="Minimum" suffix="KB" value={min} onChange={setMin} min={0} max={19999} />
            <NumberField label="Keep under" suffix="KB" value={max} onChange={setMax} min={1} max={20000} />
          </div>}
          {crop && <details>
            <summary>Adjust crop · Zoom and position</summary>
            {([['Zoom', zoom, setZoom], ['Horizontal', position, setPosition], ['Vertical', vertical, setVertical]] as const).map(([label, value, change]) =>
              <label className="block text-sm" key={label}>{label} · {value}%
                <input className="block w-full" type="range" min={label === 'Zoom' ? 100 : 0} max={label === 'Zoom' ? 300 : 100}
                  value={value} onChange={e => change(Number(e.target.value))} />
              </label>)}
          </details>}
          {p.mode === 'pad' && <p className="text-xs text-ink-muted">White margins keep the full signature visible.</p>}
          {!check && result && (result.width > f.width || result.height > f.height) &&
            <p className="text-xs">Enlarging may soften fine details. Check the preview.</p>}
          {max && <p className="text-xs text-ink-muted">1 KB = 1,000 bytes. Match your form before submitting.</p>}
        </div>
        <div className="edit-preview">
          {check ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image.url} alt="Original portrait" className="mx-auto max-h-64 max-w-full object-contain" />
          ) : <BeforeAfter beforeSrc={image.url} afterSrc={url} alt={file.name}
            beforeMeta={dimensions(f.width, f.height) + ' · ' + formatBytes(f.bytes)}
            afterMeta={result ? dimensions(result.width, result.height) + ' · ' + formatBytes(result.bytes) : undefined} />}
        </div>
      </div>
      <div className="edit-result">
        <div role="status" aria-atomic="true" className="min-w-0 text-sm">
          <p className="font-medium">{status}</p>
          {check && <p>{dimensions(f.width, f.height)} · {formatBytes(f.bytes)} · Original unchanged</p>}
          {result && <p className="text-xs text-ink-muted">{dimensions(result.width, result.height)} · {result.bytes.toLocaleString('en-US')} bytes{p.dpi ? ' · ' + p.dpi + ' DPI' : ''}</p>}
        </div>
        {!check && <button type="button" disabled={!ready} className="min-h-11 shrink-0 bg-ink px-4 text-sm font-medium text-paper disabled:opacity-50"
          onClick={() => { if (ready) downloadBlob(result.blob, p.filename ?? 'photo-' + result.width + 'x' + result.height + '.jpg'); }}>
          Download JPG
        </button>}
      </div>
    </>
  );
}
