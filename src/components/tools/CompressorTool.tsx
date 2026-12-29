'use client';

import { useMemo, useState } from 'react';
import { byteBudget } from '@/lib/format';
import type { ProcessRequest, TargetFormat } from '@/lib/image/types';
import { Toggle } from './Fields';
import { FormatPicker, useEncoderSupport } from './FormatPicker';
import { NumberField } from './NumberField';
import { PhotoEditor } from './PhotoEditor';
import { QualitySlider } from './QualitySlider';
import { SegmentedControl } from './SegmentedControl';
import { SizePresets } from './SizePresets';
import { useSingleImage } from './useImageTool';

type Mode = 'quality' | 'target';

export function CompressorTool({ limitKb }: { limitKb?: number }) {
  const source = useSingleImage();
  const { image } = source;
  const support = useEncoderSupport();
  const [mode, setMode] = useState<Mode>('target');
  const [quality, setQuality] = useState(75);
  const [kb, setKb] = useState<number | null>(100);
  const [allowDownscale, setAllowDownscale] = useState(true);
  const [format, setFormat] = useState<TargetFormat>('source');
  const target = limitKb !== undefined || mode === 'target';
  const budget = target ? byteBudget(limitKb ?? kb) : undefined;
  const issue = target && budget === undefined ? 'Enter a whole number from 5 to 20,000 KB.' : undefined;
  const png = format === 'image/png' || (format === 'source' && image?.facts.detectedType === 'image/png');
  const request = useMemo<ProcessRequest | null>(() => {
    if (!image || issue) return null;
    return {
      file: image.file, name: image.file.name, format, quality: quality / 100,
      resize: { mode: 'none' }, targetBytes: budget, allowDownscale: target && allowDownscale,
    };
  }, [image, issue, format, quality, budget, target, allowDownscale]);

  if (limitKb !== undefined) {
    return (
      <PhotoEditor source={source} kind="compress" request={request} issue={issue} limitKb={limitKb}>
        <Toggle label="Reduce dimensions if needed" checked={allowDownscale} onChange={setAllowDownscale}
          hint={allowDownscale ? 'Turn off to keep the original width and height.' : 'Width and height are locked.'} />
        <details>
          <summary>More options · Format</summary>
          <FormatPicker value={format} onChange={setFormat} support={support} />
        </details>
      </PhotoEditor>
    );
  }

  return (
    <PhotoEditor source={source} kind="compress" request={request} issue={issue}>
      <SegmentedControl<Mode> legend="Compress by" hideLegend value={mode} onChange={setMode}
        options={[{ value: 'target', label: 'Target size' }, { value: 'quality', label: 'Quality' }]} />
      <SizePresets value={target ? kb : null} onPick={n => { setMode('target'); setKb(n); }} />
      {target ? (
        <>
          <NumberField label="Keep file under" value={kb} onChange={setKb} min={5} max={20000}
            suffix="KB" hint="1 KB = 1,000 bytes" />
          <Toggle label="Reduce dimensions if needed" checked={allowDownscale} onChange={setAllowDownscale} />
        </>
      ) : png ? (
        <p className="text-sm">PNG has no quality setting. Choose JPG or WebP in More options to adjust quality.</p>
      ) : <QualitySlider value={quality} onChange={setQuality} />}
      <details>
        <summary>More options · Format</summary>
        <FormatPicker value={format} onChange={setFormat} support={support} />
      </details>
    </PhotoEditor>
  );
}
