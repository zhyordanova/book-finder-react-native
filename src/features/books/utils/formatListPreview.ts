import { formatList } from './formatList';

export function formatListPreview(
  values: readonly string[],
  limit: number,
  fallback = '—',
) {
  return formatList(values.slice(0, limit), fallback);
}
