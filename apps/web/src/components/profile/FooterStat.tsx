const FooterStat = ({ label }: { label: string }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-[28px] font-semibold text-neutral-900 dark:text-neutral-100">
        0
      </div>
      <div className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
    </div>
  );
};

export default FooterStat;
