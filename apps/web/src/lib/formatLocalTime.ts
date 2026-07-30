const formatLocalTime = (offsetMin?: number) => {
  if (offsetMin === undefined || offsetMin === null) {
    return '';
  }
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + offsetMin * 60000);
  try {
    return local.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
};

export default formatLocalTime;
