'use client';

import { useMemo, useState } from 'react';
import { computeTargetSize } from '@/lib/image/resize';
import type { ProcessRequest, ResizeSpec, TargetFormat } from '@/lib/image/types';
import { Toggle } from './Fields';
import { FormatPicker, useEncoderSupport } from './FormatPicker';
import { NumberField } from './NumberField';
import { PhotoEditor } from './PhotoEditor';
import { QualitySlider } from './QualitySlider';
import { SegmentedControl } from './SegmentedControl';
import { useSingleImage } from './useImageTool';

type Mode = 'exact' | 'fit' | 'percent';
const valid = (n: number | null, max = 20000) => n !== null && Number.isInteger(n) && n > 0 && n <= max;

export function ResizerTool() {
  const source = useSingleImage();
  return <ResizeEditor key={source.image?.url ?? 'empty'} source={source} />;
}

function ResizeEditor({ source }: { source: ReturnType<typeof useSingleImage> }) {
  const { image } = source;
  const support = useEncoderSupport();
  const [mode, setMode] = useState<Mode>('exact');
  const [width, setWidth] = useState<number | null>(image?.facts.width ?? null);
  const [height, setHeight] = useState<number | null>(image?.facts.height ?? null);
  const [percent, setPercent] = useState<number | null>(50);
  const [lock, setLock] = useState(true);
  const [noUpscale, setNoUpscale] = useState(true);
  const [format, setFormat] = useState<TargetFormat>('source');
  const [quality, setQuality] = useState(82);
  const png = format === 'image/png' || (format === 'source' && image?.facts.detectedType === 'image/png');
  const ratio = image ? image.facts.width / image.facts.height : 1;
  const scaledHeight = (w: number) => Math.max(1, Math.round(w / ratio));
  const issue = mode === 'percent'
    ? valid(percent, 400) ? undefined : 'Enter a whole percentage from 1 to 400.'
    : (width === null && height === null) || (width !== null && !valid(width)) ||
      (height !== null && !valid(height)) || (mode === 'exact' && (!width || !height))
      ? 'Enter whole pixel values from 1 to 20,000.' : undefined;

  const request = useMemo<ProcessRequest | null>(() => {
    if (!image || issue) return null;
    const resize: ResizeSpec = mode === 'percent' ? { mode, percent: percent ?? 100 }
      : { mode, width: width ?? undefined, height: height ?? undefined, noUpscale };
    const size = computeTargetSize(image.facts.width, image.facts.height, resize);
    if (size.width === image.facts.width && size.height === image.facts.height &&
        format === 'source' && (png || quality === 82)) return null;
    return { file: image.file, name: image.file.name, format, quality: quality / 100, resize };
  }, [image, issue, mode, percent, width, height, noUpscale, format, png, quality]);

  return (
    <PhotoEditor source={source} kind="resize" request={request} issue={issue}>
      <SegmentedControl<Mode> legend="Resize by" hideLegend value={mode} columns={3}
        onChange={next => {
          if (next === 'exact' && lock) {
            if (width) setHeight(scaledHeight(width));
            else if (height) setWidth(Math.max(1, Math.round(height * ratio)));
          }
          setMode(next);
        }}
        options={[{ value: 'exact', label: 'Exact size' }, { value: 'fit', label: 'Fit inside' },
          { value: 'percent', label: 'Percent' }]} />
      {mode === 'percent' ? (
        <NumberField label="Scale" value={percent} onChange={setPercent} min={1} max={400} suffix="%" />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <NumberField label={mode === 'fit' ? 'Max width' : 'Width'} value={width} onChange={w => {
              setWidth(w);
              if (lock && w && mode === 'exact') setHeight(scaledHeight(w));
            }} min={1} max={20000} suffix="px" />
            <NumberField label={mode === 'fit' ? 'Max height' : 'Height'} value={height} onChange={h => {
              setHeight(h);
              if (lock && h && mode === 'exact') setWidth(Math.max(1, Math.round(h * ratio)));
            }} min={1} max={20000} suffix="px" />
          </div>
          {mode === 'exact' ? (
            <Toggle label="Lock aspect ratio" checked={lock} onChange={checked => {
              setLock(checked);
              if (checked && width) setHeight(scaledHeight(width));
            }} hint={lock ? undefined : 'Different proportions will stretch your image.'} />
          ) : <Toggle label="Never enlarge" checked={noUpscale} onChange={setNoUpscale} />}
        </>
      )}
      <details>
        <summary>Customize</summary>
        {mode !== 'percent' && (
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Common widths">
            {[320, 640, 800, 1080, 1280, 1920].map(w =>
              <button key={w} type="button" onClick={() => { setWidth(w); setHeight(scaledHeight(w)); }}
                className="min-h-11 border border-rule text-sm hover:bg-paper">{w}px</button>)}
          </div>
        )}
        <FormatPicker value={format} onChange={setFormat} support={support} />
        {!png && <QualitySlider value={quality} onChange={setQuality} />}
      </details>
    </PhotoEditor>
  );
}
