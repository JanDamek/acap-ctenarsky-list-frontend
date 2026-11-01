export const STATES = { chci_precist: "Chci přečíst", rozecteno: "Rozečteno", precteno: "Přečteno" };
export const stars = (n) => (n == null ? "–" : "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n)));
