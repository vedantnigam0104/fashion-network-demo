import React from 'react';

type DualRangeSliderProps = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
};

function DualRangeSlider({ min, max, value, onChange }: DualRangeSliderProps) {
  // Helper to clamp within [min, max]
  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  // Clamp incoming value from parent (so if it sends <min or >max, we fix it)
  const rawA = value[0];
  const rawB = value[1];
  const a = clamp(rawA);
  const b = clamp(rawB);

  const left = ((Math.min(a, b) - min) / (max - min)) * 100;
  const right = ((Math.max(a, b) - min) / (max - min)) * 100;

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = clamp(Number(e.target.value));
    // if you want to prevent min from going beyond max:
    const safeNext = Math.min(next, b);
    onChange([safeNext, b]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = clamp(Number(e.target.value));
    // if you want to prevent max from going below min:
    const safeNext = Math.max(next, a);
    onChange([a, safeNext]);
  };

  return (
    <div className="px-3">
      <div className="mb-2 flex justify-between text-sm text-neutral-500 dark:text-white">
        <span>{min}</span>
        <span>{max}</span>
      </div>

      <div className="relative h-6">
        {/* full track */}
        <div
          className="absolute top-1/2 w-full -translate-y-1/2 rounded-full bg-neutral-300 dark:bg-neutral-700"
          style={{ height: 4 }}
        />
        {/* active range */}
        <div
          className="absolute top-1/2 -translate-y-1/2 rounded-full bg-neutral-900 dark:bg-neutral-100"
          style={{ left: `${left}%`, right: `${100 - right}%`, height: 4 }}
        />

        {/* range inputs */}
        <input
          type="range"
          min={min}
          max={max}
          value={a}
          onChange={handleMinChange}
          className="absolute left-0 top-0 h-6 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={b}
          onChange={handleMaxChange}
          className="absolute left-0 top-0 h-6 w-full appearance-none bg-transparent"
        />

        {/* custom thumbs */}
        <Thumb percent={left} />
        <Thumb percent={right} />
      </div>
    </div>
  );
}

function Thumb({ percent }: { percent: number }) {
  return (
    <div
      className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-4 border-neutral-900 bg-white dark:border-neutral-100 dark:bg-neutral-700"
      style={{ left: `calc(${percent}% - 10px)` }}
    />
  );
}

export default DualRangeSlider;
