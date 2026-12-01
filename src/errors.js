const MESSAGES = {
  bookNotFound: "Kniha už neexistuje.",
  entryNotFound: "Zápis už neexistuje.",
  isbnNotFound: "Knihu se zadaným ISBN se nepodařilo najít v žádném katalogu, vyplňte údaje ručně.",
  isbnServiceUnavailable: "Katalogy knih jsou teď nedostupné (například vyčerpaný limit dotazů), zkuste to později nebo vyplňte údaje ručně.",
  invalidDtoIn: "Formulář obsahuje neplatné údaje.",
  networkError: "Server není dostupný, zkuste to znovu.",
  unexpectedError: "Došlo k neočekávané chybě.",
  invalidJson: "Požadavek má neplatný formát.",
};

const FIELD_LABELS = {
  title: "Název", author: "Autor", isbn: "ISBN", year: "Rok vydání", description: "Popis", coverUrl: "Odkaz na obálku",
  state: "Stav", genre: "Žánr", rating: "Hodnocení", date: "Datum (existující datum, ne v budoucnosti)", note: "Poznámka", id: "Identifikátor", bookId: "Kniha",
};

const invalidFields = (params = {}) =>
  [params.invalidTypeKeyMap, params.invalidValueKeyMap, params.missingKeyMap]
    .flatMap((map) => Object.keys(map ?? {}))
    .map((key) => FIELD_LABELS[key] ?? key);

export const errorKey = (error) => error?.code?.split("/").pop() ?? "unexpectedError";

export const isNotFound = (error) => ["bookNotFound", "entryNotFound"].includes(errorKey(error));

export function describeError(error) {
  const key = errorKey(error);
  const fields = invalidFields(error?.params);
  const base = MESSAGES[key] ?? error?.message ?? "Došlo k neočekávané chybě.";
  return fields.length ? `${base} Zkontrolujte: ${fields.join(", ")}.` : base;
}
