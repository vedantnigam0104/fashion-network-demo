function PillRow({
  options,
  value,
  onToggle,
}: {
  options: string[];
  value: string[];
  onToggle: (opt: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            className={`rounded-full border px-4 py-[5px] text-sm transition ${
              active
                ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-gray-600 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-800'
            }`}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default PillRow;
