export const STATES = { want_to_read: "Chci přečíst", reading: "Čtu", read: "Přečteno" };
export const GENRES = {
  fiction: "Beletrie", fantasy: "Fantasy", scifi: "Sci-fi", crime: "Detektivka", thriller: "Thriller", horror: "Horor",
  romance: "Romance", historical: "Historický román", biography: "Biografie", nonfiction: "Naučná", children: "Pro děti",
  poetry: "Poezie", humor: "Humor", other: "Jiné",
};
export const stars = (n) => (n == null ? "–" : "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n)));

const byText = (key) => (a, b) => (a[key] ?? "").localeCompare(b[key] ?? "", "cs");
const byNumberDesc = (key) => (a, b) => (b[key] ?? -1) - (a[key] ?? -1);

export const SORTS = {
  newest: { label: "Naposledy přidané", compare: () => 0, reversed: true },
  title: { label: "Název (A–Z)", compare: byText("title") },
  author: { label: "Autor (A–Z)", compare: byText("author") },
  rating: { label: "Hodnocení (nejlepší první)", compare: byNumberDesc("averageRating") },
  entries: { label: "Počet zápisů (nejvíc první)", compare: byNumberDesc("entryCount") },
};

export const sortBooks = (books, sortKey) => {
  const { compare, reversed } = SORTS[sortKey];
  const ordered = reversed ? [...books].reverse() : [...books];
  return ordered.sort(compare);
};
