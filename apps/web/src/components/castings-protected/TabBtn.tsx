import React from 'react';

function TabBtn({
  text,
  active,
  onClick,
}: {
  text: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative -mb-px border-b-2 px-2 py-3 text-sm transition ${active ? 'border-neutral-900 font-semibold dark:border-neutral-100' : 'border-transparent text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300'}`}>
      {text}
      {active && (
        <span className="absolute -bottom-[2px] left-0 h-[2px] w-full rounded-full bg-neutral-900 dark:bg-neutral-100" />
      )}
    </button>
  );
}

export default TabBtn;
