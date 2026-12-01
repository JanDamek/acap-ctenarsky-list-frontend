export const STATES = { want_to_read: "Want to read", reading: "Reading", read: "Read" };
export const GENRES = {
  fiction: "Fiction", fantasy: "Fantasy", scifi: "Sci-fi", crime: "Crime", thriller: "Thriller", horror: "Horror",
  romance: "Romance", historical: "Historical novel", biography: "Biography", nonfiction: "Non-fiction", children: "Children",
  poetry: "Poetry", humor: "Humor", other: "Other",
};
export const stars = (n) => (n == null ? "–" : "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n)));

const byText = (key) => (a, b) => (a[key] ?? "").localeCompare(b[key] ?? "", "en");
const byNumberDesc = (key) => (a, b) => (b[key] ?? -1) - (a[key] ?? -1);

export const SORTS = {
  newest: { label: "Recently added", compare: () => 0, reversed: true },
  title: { label: "Title (A–Z)", compare: byText("title") },
  author: { label: "Author (A–Z)", compare: byText("author") },
  rating: { label: "Rating (best first)", compare: byNumberDesc("averageRating") },
  entries: { label: "Number of entries (most first)", compare: byNumberDesc("entryCount") },
};

export const sortBooks = (books, sortKey) => {
  const { compare, reversed } = SORTS[sortKey];
  const ordered = reversed ? [...books].reverse() : [...books];
  return ordered.sort(compare);
};
