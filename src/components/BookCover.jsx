import { useState } from "react";

export default function BookCover({ book, height }) {
  const [broken, setBroken] = useState(false);
  if (!book.obalkaUrl || broken) return null;
  return <img src={book.obalkaUrl} alt={`Obálka: ${book.nazev}`} height={height} style={{ objectFit: "contain", flexShrink: 0 }} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />;
}
