'use client';

import { useState } from 'react';
import { DropZone } from './DropZone';
import { NumberField } from './NumberField';
import { LocalBadge, WorkspacePanel } from './WorkspacePanel';
import { useSingleImage } from './useImageTool';

export type PrintMode = 'standard' | 'print' | 'passport' | 'density';
const sizes = [[4, 6], [5, 7], [8, 10], [8, 12], [11, 14], [2, 3], [2, 2]];
const round = (n: number) => Math.round(n * 100) / 100;

export function PrintTool({ mode }: { mode: PrintMode }) {
  const cm = mode === 'passport';
  const unit = cm ? 'cm' : 'in';
  const [w, setW] = useState<number | null>(cm ? 3.5 : 4);
  const [h, setH] = useState<number | null>(cm ? 4.5 : 6);
  const [ppi, setPpi] = useState<number | null>(300);
  const [x, setX] = useState<number | null>(cm ? 630 : 1200);
  const [y, setY] = useState<number | null>(cm ? 810 : 1800);
  const { image, loading, error, load, clear } = useSingleImage();
  const width = image ? image.facts.width : x;
  const height = image ? image.facts.height : y;
  const a = (w ?? 0) / (cm ? 2.54 : 1);
  const b = (h ?? 0) / (cm ? 2.54 : 1);
  const valid = w && h && w >= 0.1 && h >= 0.1 && w <= 1000 && h <= 1000 &&
    ppi && Number.isInteger(ppi) && ppi >= 1 && ppi <= 4800;
  const px = Math.round(a * (ppi ?? 0));
  const py = Math.round(b * (ppi ?? 0));
  const usable = width && height && Number.isInteger(width) && Number.isInteger(height)
    && width > 0 && height > 0 && width <= 100000 && height <= 100000;
  const fill = usable ? Math.min(width / a, height / b) : 0;
  const loss = usable && valid ? Math.max(0, 100 * (1 - (fill * a * fill * b) / (width * height))) : 0;
  return (
    <WorkspacePanel label={mode === 'density' ? 'Print resolution' : 'Print size planner'} status={<LocalBadge />}>
      <div className="extra-workspace grid gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          {mode === 'standard' && <div className="flex flex-wrap gap-2">
            {sizes.map(([u,v]) => <button key={u + '-' + v} type="button" className="min-h-11 border border-rule px-3 text-sm hover:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
              aria-pressed={w === u && h === v} onClick={() => { setW(u); setH(v); }}>{u} × {v}</button>)}
          </div>}
          <div className="grid grid-cols-2 gap-2">
            <NumberField label="Print width" suffix={unit} step={0.01} min={0.1} max={1000} value={w} onChange={setW} />
            <NumberField label="Print height" suffix={unit} step={0.01} min={0.1} max={1000} value={h} onChange={setH} />
          </div>
          <div className="flex items-end gap-3">
            <div className="min-w-0 flex-1"><NumberField label="Target resolution" suffix="PPI" min={1} max={4800} value={ppi} onChange={setPpi} /></div>
            <button type="button" className="min-h-11 border border-rule px-3 text-sm" onClick={() => { setW(h); setH(w); }}>Swap sides</button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <NumberField label="Image width" suffix="px" value={width} disabled={!!image} min={1} max={100000} onChange={setX} />
            <NumberField label="Image height" suffix="px" value={height} disabled={!!image} min={1} max={100000} onChange={setY} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <DropZone compact compactLabel={image ? 'Change photo' : 'Read pixels from a photo'} disabled={loading} onFiles={load} />
            {image && <button type="button" className="min-h-11 text-sm underline" onClick={clear}>Use manual values</button>}
          </div>
          {loading && <p role="status">Reading image…</p>}
          {error && <p role="alert">{error}</p>}
        </div>
        <div className="space-y-3 border border-rule bg-paper p-4" role="status" aria-atomic="true">
          {valid && usable && px > 0 && py > 0 ? <>
            <p className="text-sm text-ink-muted">{image ? 'Selected photo' : 'Entered dimensions'} · {width} × {height} px</p>
            <p className="font-display text-2xl">{round(fill)} PPI when filling the paper</p>
            <p>For {w} × {h} {unit} at {ppi} PPI, aim for <strong>{px} × {py} pixels</strong>.</p>
            <p>{round(a)} × {round(b)} in · {round(a * 2.54)} × {round(b * 2.54)} cm</p>
            <p>{loss < 0.005 ? 'The image fits the print shape.' : 'Filling the paper would crop about ' + round(loss) + '% of the image area. Fit the whole photo to keep the edges and leave margins.'}</p>
            {fill < ppi! && <p>Below your target density. Choose a smaller print or a higher resolution original.</p>}
          </> : <p>Enter positive print measurements, whole pixels and a whole resolution from 1 to 4,800 PPI.</p>}
          <p className="text-sm text-ink-muted">These are print estimates. The photo and its metadata stay unchanged.</p>
        </div>
      </div>
    </WorkspacePanel>
  );
}
