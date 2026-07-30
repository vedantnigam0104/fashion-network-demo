const Stat = ({ label, value }: { label: string; value: number | string }) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="text-[18px] font-semibold text-neutral-900 dark:text-neutral-100">
        {value}
      </div>
      <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
    </div>
  );
};

export default Stat;
