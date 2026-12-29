export function SizePresets({ value, onPick }: {
  value: number | null;
  onPick: (kb: number) => void;
}) {
  return (
    <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="File size limits">
      {[20, 50, 100, 200].map(kb => (
        <button key={kb} type="button" aria-pressed={value === kb} onClick={() => onPick(kb)}
          className="min-h-11 border border-rule bg-paper text-xs font-medium hover:border-signal aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">
          {kb} KB
        </button>
      ))}
    </div>
  );
}
