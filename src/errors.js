const MESSAGES = {
  bookNotFound: "Kniha už neexistuje.",
  entryNotFound: "Zápis už neexistuje.",
  isbnNotFound: "Kniha podle ISBN nenalezena, vyplňte ručně.",
  isbnServiceUnavailable: "Služba pro načtení ISBN není dostupná, vyplňte ručně.",
  invalidDtoIn: "Formulář obsahuje neplatné údaje.",
  networkError: "Server není dostupný, zkuste to znovu.",
  unexpectedError: "Došlo k neočekávané chybě.",
  invalidJson: "Požadavek má neplatný formát.",
};

const FIELD_LABELS = {
  nazev: "Název", autor: "Autor", isbn: "ISBN", rok: "Rok vydání", popis: "Popis", obalkaUrl: "Odkaz na obálku",
  stav: "Stav", hodnoceni: "Hodnocení", datum: "Datum (YYYY-MM-DD, existující datum)", poznamka: "Poznámka", id: "Identifikátor", knihaId: "Kniha",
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
