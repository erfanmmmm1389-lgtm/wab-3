export function normalizePersianText(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200B-\u200D\uFEFF]/g, '') // remove zero width spaces if needed
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesSearch(query: string, ...fields: (string | string[] | undefined)[]): boolean {
  if (!query || !query.trim()) return true;
  const normalizedQuery = normalizePersianText(query);
  const words = normalizedQuery.split(' ').filter(Boolean);

  const combined = fields
    .flat()
    .filter((f): f is string => Boolean(f))
    .map((f) => normalizePersianText(f))
    .join(' ');

  return words.every((word) => combined.includes(word));
}
