const MESSAGES = {
  bookNotFound: "The book no longer exists.",
  entryNotFound: "The entry no longer exists.",
  isbnNotFound: "The book with the given ISBN was not found in any catalogue, fill in the data manually.",
  isbnServiceUnavailable: "The book catalogues are unavailable now (for example the request limit is exhausted), try again later or fill in the data manually.",
  invalidDtoIn: "The form contains invalid data.",
  networkError: "The server is not reachable, try again.",
  unexpectedError: "An unexpected error occurred.",
  invalidJson: "The request has an invalid format.",
};

const FIELD_LABELS = {
  title: "Title", author: "Author", isbn: "ISBN", year: "Year of publication", description: "Description", coverUrl: "Cover URL",
  state: "State", genre: "Genre", rating: "Rating", date: "Date (an existing date, not in the future)", note: "Note", id: "Identifier", bookId: "Book",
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
  const base = MESSAGES[key] ?? error?.message ?? MESSAGES.unexpectedError;
  return fields.length ? `${base} Check: ${fields.join(", ")}.` : base;
}
