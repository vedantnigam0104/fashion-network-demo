const safeNum = (v?: number) => {
  return typeof v === 'number' && !Number.isNaN(v) ? v : 0;
};

export default safeNum;
