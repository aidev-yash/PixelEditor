'use client';

import { useState } from 'react';
import type { ProcessResult } from '@/lib/image/types';
import { NumberField } from './NumberField';

/** Extra checks are advisory. Only the file limit controls the export button. */
export function LimitCheck({ kb, result }: { kb: number; result?: ProcessResult }) {
  const [n, setN] = useState<number | null>(null);
  const bytes = result?.blob.size;
  if (!result || bytes === undefined) return null;
  const { width, height, sourceHeight, sourceWidth } = result;
  const short = Math.min(width, height);
  const room = kb * 1000 - bytes - 1;
  const text = (value: number) => value.toLocaleString('en-US');
  const fixed: Record<number, string> = {
    30: text(bytes) + ' bytes (' + (bytes / 1024).toFixed(2) + ' KiB). ' +
      (room >= 0 ? text(room) + ' more bytes would still fit.' : 'Reduce to 29,999 bytes or less.'),
    40: (width > height ? 'Landscape' : width === height ? 'Square' : 'Portrait') + ' frame. ' +
      (width === sourceWidth && height === sourceHeight ? 'Original dimensions kept.' :
        'Changed from ' + sourceWidth + ' × ' + sourceHeight + ' px. Turn off dimension reduction for a fixed frame.') +
      ' Check edges around hair and glasses.',
    50: 'The frame changed from ' + sourceWidth + ' × ' + sourceHeight + ' to ' + width + ' × ' + height + '. Check any printed date.',
    150: 'Text 12 pixels tall in the original would now be about ' + (12 * height / sourceHeight).toFixed(1) + ' pixels tall. Review the smallest line.',
    200: 'A square profile crop can be up to ' + short + ' × ' + short + ' px without enlargement.',
    300: width === sourceWidth ? 'Original screen width kept. Check small labels and punctuation.' :
      'To display this at the original width, it would need ' + Math.round(sourceWidth / width * 100) +
      '% zoom. Check small labels at that scale.',
    2000: 'This file is ' + (bytes / 1000000).toFixed(4) + ' MB or ' + (bytes / 1048576).toFixed(4) + ' MiB. The limit uses decimal MB.',
  };
  if (kb === 15) {
    const stroke = n ?? 2;
    return (
      <details>
        <summary>Estimate signature stroke thickness</summary>
        <NumberField label="Original stroke thickness" placeholder="2" suffix="px" min={1} value={n} onChange={setN} />
        <p role="status" className="text-sm">{stroke > 0 && Number.isSafeInteger(stroke) && stroke <= sourceHeight
          ? 'A ' + stroke + ' px horizontal line would be about ' + (stroke * height / sourceHeight).toFixed(1) +
            ' px thick after scaling. Zoom in to check the actual ink.'
          : 'Enter whole pixels within the original height.'}</p>
      </details>
    );
  }
  if (kb === 500) {
    return (
      <details>
        <summary>Check a shared 500 KB allowance</summary>
        <NumberField label="Other attachments combined" suffix="bytes" min={0} value={n} onChange={setN} />
        <p role="status" className="text-sm">{n === null || n < 0 || !Number.isSafeInteger(n) ? 'Enter whole bytes.'
          : text(bytes + n) + ' bytes total. ' + (n <= room ? 'Under the shared limit.' : 'At or over 500 KB.')}</p>
      </details>
    );
  }
  if (kb === 20) {
    return (
      <details>
        <summary>Check a required width</summary>
        <NumberField label="Required width" suffix="px" min={1} value={n} onChange={setN} />
        <p role="status" className="text-sm">{n === null || n < 1 || !Number.isSafeInteger(n) ? 'Enter whole pixels.'
          : (n === width ? 'Width matches.' : 'Width differs.') + ' Result is ' + width + ' × ' + height + ' px.'}</p>
      </details>
    );
  }
  return fixed[kb] ? <p className="text-xs text-ink-muted">{fixed[kb]}</p> : null;
}
