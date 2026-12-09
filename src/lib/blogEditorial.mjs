// Dates describe the substantive edits shipped with these article sections.
const editorialModifiedDates = Object.freeze({
  "custom-website-vs-wordpress-website-which-is-better": "2026-12-09",
  "website-development-process-from-idea-to-launch": "2026-12-09",
  "website-maintenance-checklist-for-business-owners": "2026-12-09",
  "how-much-does-website-development-cost-in-pune-in-2027": "2026-12-09",
  "seo-vs-google-ads-what-should-pune-businesses-choose": "2026-12-09",
});

export const sourceDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return undefined;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return undefined;
  const day = value.slice(0, 10);
  if (new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10) !== day) return undefined;
  return value.length === 10 ? value : date.toISOString();
};

export const editorialDate = (slug, publishedAt, modifiedAt) => {
  if (!Object.prototype.hasOwnProperty.call(editorialModifiedDates, slug)) return undefined;
  const date = editorialModifiedDates[slug];
  const published = sourceDate(publishedAt);
  const modified = sourceDate(modifiedAt);
  if (!published || published.slice(0, 10) > date || (modified && modified.slice(0, 10) >= date)) return undefined;
  return date;
};
