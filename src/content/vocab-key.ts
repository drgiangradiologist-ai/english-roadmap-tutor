/** Stable, human-readable id for a seed vocab item. Never depends on array position. */
export function vocabKey(v: { unit_id: string; headword: string; pos: string }): string {
  const slug = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  return `${v.unit_id}:${slug(v.headword)}:${slug(v.pos)}`;
}
