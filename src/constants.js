export const STATES = { chci_precist: "Chci přečíst", rozecteno: "Čtu", precteno: "Přečteno" };
export const GENRES = {
  beletrie: "Beletrie", fantasy: "Fantasy", scifi: "Sci-fi", detektivka: "Detektivka", thriller: "Thriller", horor: "Horor",
  romance: "Romance", historicky: "Historický román", biografie: "Biografie", naucna: "Naučná", pro_deti: "Pro děti",
  poezie: "Poezie", humor: "Humor", jine: "Jiné",
};
export const stars = (n) => (n == null ? "–" : "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n)));

const byText = (key) => (a, b) => (a[key] ?? "").localeCompare(b[key] ?? "", "cs");
const byNumberDesc = (key) => (a, b) => (b[key] ?? -1) - (a[key] ?? -1);

export const SORTS = {
  newest: { label: "Naposledy přidané", compare: () => 0, reversed: true },
  nazev: { label: "Název (A–Z)", compare: byText("nazev") },
  autor: { label: "Autor (A–Z)", compare: byText("autor") },
  hodnoceni: { label: "Hodnocení (nejlepší první)", compare: byNumberDesc("prumerneHodnoceni") },
  zapisy: { label: "Počet zápisů (nejvíc první)", compare: byNumberDesc("pocetZapisu") },
};

export const sortBooks = (books, sortKey) => {
  const { compare, reversed } = SORTS[sortKey];
  const ordered = reversed ? [...books].reverse() : [...books];
  return ordered.sort(compare);
};
