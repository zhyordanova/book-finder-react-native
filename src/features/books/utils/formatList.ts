export function formatList(
  values?: readonly string[],
  fallback = '—',
  separator = ', ',
) {
  const validValues = (values ?? [])
    .map(value => value.trim())
    .filter(Boolean);

  return validValues.length > 0 ? validValues.join(separator) : fallback;
}
