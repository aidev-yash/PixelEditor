import { useState } from 'react';
import type { ImageFacts } from '@/lib/image/types';

const fields = [
  ['width', 'Width (px)'],
  ['height', 'Height (px)'],
  ['kb', 'Under (KB)'],
] as const;

const empty = { width: '', height: '', kb: '', format: '' };

type Props = {
  entries: ReadonlyArray<{ id: string; file: File; facts: ImageFacts }>;
  formats: Record<string, string>;
};

export function RequirementCheck({ entries, formats }: Props) {
  const [limits, setLimits] = useState(empty);
  const active = Object.values(limits).some(Boolean);
  const invalid = fields.filter(([key]) => limits[key] &&
    (!/^\d+$/.test(limits[key]) || Number(limits[key]) < 1 ||
      !Number.isSafeInteger(Number(limits[key]) * (key === 'kb' ? 1000 : 1))));
  const width = Number(limits.width);
  const height = Number(limits.height);
  const cap = Number(limits.kb) * 1000;
  const format = limits.format;
  const control = 'mt-1 block min-h-11 w-full min-w-0 border border-rule bg-paper px-2 text-base text-ink';
  const rows = entries.map(({ id, file, facts }) => {
    const issues = [];
    if (width && width !== facts.width) issues.push('Width must be ' + width + ' px');
    if (height && height !== facts.height) issues.push('Height must be ' + height + ' px');
    if (cap && facts.bytes >= cap) {
      const excess = facts.bytes - cap + 1;
      issues.push('Reduce by at least ' + excess.toLocaleString('en-US') + (excess === 1 ? ' byte' : ' bytes'));
    }
    if (format && format !== facts.detectedType) {
      issues.push(facts.detectedType ? 'Requires ' + formats[format] : 'Cannot verify format');
    }
    return { id, name: file.name, facts, issues };
  });
  const count = rows.filter(row => !row.issues.length).length;

  return (
    <details className="border-y border-rule">
      <summary className="cursor-pointer py-3 text-sm font-semibold">Check form requirements</summary>
      <div className="space-y-3 pb-4">
        <p className="text-sm text-ink-muted">Enter only the rules your form gives. Dimensions must match exactly.
          Under 100 KB means fewer than 100,000 bytes.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {fields.map(([key, label]) => (
            <label className="min-w-0 text-sm" key={key}>
              {label}
              <input className={control} type="text" inputMode="numeric" autoComplete="off"
                value={limits[key]} placeholder="Any"
                aria-invalid={invalid.some(([field]) => field === key)}
                onChange={event => setLimits({ ...limits, [key]: event.target.value.trim() })} />
            </label>
          ))}
          <label className="min-w-0 text-sm">Format
            <select className={control} value={format}
              onChange={event => setLimits({ ...limits, format: event.target.value })}>
              <option value="">Any</option>
              {Object.entries(formats).map(([mime, label]) => <option key={mime} value={mime}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm">
          <span role="status" className={invalid.length ? 'text-danger' : 'font-medium'}>
            {!active ? 'Select a rule to compare your files.' : invalid.length
              ? 'Enter positive whole numbers for ' + invalid.map(([, label]) => label).join(', ') + '.'
              : count + ' of ' + rows.length + ' match the selected rules.'}
          </span>
          {active && <button type="button" className="min-h-11 underline underline-offset-2"
            onClick={() => setLimits(empty)}>Reset rules</button>}
        </div>
        {active && !invalid.length && (
          <>
            <ul className="divide-y divide-rule border border-rule text-sm">
              {rows.map(({ id, name, facts, issues }) => (
                <li key={id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <strong>{name}</strong>
                    <p className="text-xs text-ink-muted">{facts.width} × {facts.height} px · {facts.bytes.toLocaleString('en-US')} bytes · {facts.detectedType ? formats[facts.detectedType] ?? facts.detectedType : 'Unknown format'}</p>
                  </div>
                  {issues.length ? <span className="text-caution">{issues.join(' · ')}</span>
                    : <span className="font-medium text-local">Matches</span>}
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-muted">This checks only the rules you entered. The receiving site may have other requirements.</p>
          </>
        )}
      </div>
    </details>
  );
}
