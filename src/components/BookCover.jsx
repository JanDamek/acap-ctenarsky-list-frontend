import { useState } from "react";
import { TEXTS } from "../texts.js";

const openLibraryCover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`;
const obalkyKnihCover = (isbn) => `https://www.obalkyknih.cz/api/cover?isbn=${isbn}`;

const coverCandidates = ({ coverUrl, isbn }) => {
  const plainIsbn = isbn?.replaceAll("-", "");
  return [coverUrl, plainIsbn && openLibraryCover(plainIsbn), plainIsbn && obalkyKnihCover(plainIsbn)].filter(Boolean);
};

function CoverPlaceholder({ height, title }) {
  return (
    <div role="img" aria-label={TEXTS.noCover(title)} className="d-flex align-items-center justify-content-center bg-light text-muted border rounded flex-shrink-0" style={{ width: height * 0.68, height, fontSize: height / 3 }}>
      📖
    </div>
  );
}

export default function BookCover({ book, height }) {
  const candidates = coverCandidates(book);
  const [failed, setFailed] = useState(0);
  const src = candidates[failed];
  if (!src) return <CoverPlaceholder height={height} title={book.title} />;
  return <img key={src} src={src} alt={TEXTS.cover(book.title)} height={height} style={{ objectFit: "contain", flexShrink: 0 }} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(failed + 1)} />;
}
