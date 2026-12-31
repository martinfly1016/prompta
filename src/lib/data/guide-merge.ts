export function mergeGuideDates(
  dbGuides: { slug: string; updatedAt: Date }[],
  mockGuides: { slug: string }[],
): { slug: string; updatedAt: Date }[] {
  const merged = new Map<string, Date>()
  for (const guide of mockGuides) {
    merged.set(guide.slug, new Date())
  }
  for (const guide of dbGuides) {
    merged.set(guide.slug, guide.updatedAt)
  }
  return Array.from(merged.entries()).map(([slug, updatedAt]) => ({ slug, updatedAt }))
}
