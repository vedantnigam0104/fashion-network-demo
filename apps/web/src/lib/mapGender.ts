export default function mapGender(code?: string) {
  if (code === '2550') {
    return 'Male';
  }
  if (code === '2551') {
    return 'Female';
  }
  return '—';
}
