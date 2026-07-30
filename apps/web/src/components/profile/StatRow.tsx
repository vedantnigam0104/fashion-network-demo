const StatRow = ({ label, value }: { label: string; value: number }) => {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="text-[13px] text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
      <div className="text-[16px] text-neutral-800 dark:text-neutral-200">
        {value}
      </div>
    </div>
  );
};

export default StatRow;
