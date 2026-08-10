export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

export function sanitizeLeadInput<T extends Record<string, unknown>>(data: T): T {
  const sanitized = { ...data };
  const mutable = sanitized as Record<string, unknown>;
  for (const key of Object.keys(mutable)) {
    if (typeof mutable[key] === 'string') {
      mutable[key] = sanitizeInput(mutable[key] as string);
    }
  }
  return sanitized;
}
