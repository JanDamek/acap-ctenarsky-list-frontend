async function call(method, command, dtoIn = {}) {
  const query = method === "GET" ? `?${new URLSearchParams(dtoIn)}` : "";
  const response = await fetch(`/${command}${query}`, {
    method,
    headers: method === "POST" ? { "Content-Type": "application/json" } : undefined,
    body: method === "POST" ? JSON.stringify(dtoIn) : undefined,
  }).catch(() => {
    throw Object.assign(new Error("Server is not reachable."), { code: "networkError" });
  });
  const dtoOut = await response.json().catch(() => ({ uuAppErrorMap: {} }));
  if (!response.ok) {
    const [code, error] = Object.entries(dtoOut.uuAppErrorMap ?? {})[0] ?? ["unexpectedError", {}];
    throw Object.assign(new Error(error.message ?? "Unexpected error."), { code, params: error.params });
  }
  return dtoOut;
}

export const api = {
  bookList: (state) => call("GET", "book/list", state ? { state } : {}),
  bookGet: (id) => call("GET", "book/get", { id }),
  bookLookupIsbn: (isbn) => call("GET", "book/lookupIsbn", { isbn }),
  bookCreate: (dtoIn) => call("POST", "book/create", dtoIn),
  bookUpdate: (dtoIn) => call("POST", "book/update", dtoIn),
  bookDelete: (id) => call("POST", "book/delete", { id }),
  entryCreate: (dtoIn) => call("POST", "entry/create", dtoIn),
  entryUpdate: (dtoIn) => call("POST", "entry/update", dtoIn),
  entryDelete: (id) => call("POST", "entry/delete", { id }),
};
