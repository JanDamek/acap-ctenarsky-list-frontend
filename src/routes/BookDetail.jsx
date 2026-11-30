import { useCallback, useState } from "react";
import { Alert, Badge, Button, ListGroup } from "react-bootstrap";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import BookCover from "../components/BookCover.jsx";
import { describeError, isNotFound } from "../errors.js";
import { api } from "../api.js";
import Async from "../components/Async.jsx";
import EntryModal from "../components/EntryModal.jsx";
import { GENRES, STATES, stars } from "../constants.js";
import { useAsync } from "../useAsync.js";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listPath = `/${useLocation().state?.listSearch ?? ""}`;
  const loader = useCallback(() => api.bookGet(id), [id]);
  const { status, data: book, error, reload } = useAsync(loader);
  const [modal, setModal] = useState(null);
  const [actionError, setActionError] = useState(null);

  const attempt = async (action) => {
    setActionError(null);
    try {
      await action();
    } catch (err) {
      setActionError(err);
      if (isNotFound(err)) reload();
    }
  };
  const removeBook = () => attempt(async () => {
    if (!confirm("Opravdu smazat knihu i se všemi zápisy?")) return;
    await api.bookDelete(id);
    navigate(listPath);
  });
  const removeEntry = (entryId) => attempt(async () => {
    await api.entryDelete(entryId);
    reload();
  });

  if (status === "error" && isNotFound(error)) {
    return <Alert variant="warning">Kniha nenalezena. <Link to={listPath}>Zpět na seznam knih</Link></Alert>;
  }

  return (
    <Async status={status} error={error} onRetry={reload}>
      {book && (
        <>
          <Button as={Link} to={listPath} variant="outline-secondary" size="sm" className="mb-3">← Zpět na seznam</Button>
          {actionError && <Alert variant="danger">{describeError(actionError)}</Alert>}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <BookCover book={book} height={160} />
            <div className="flex-grow-1 mx-3">
              <h1 className="h3 m-0">{book.nazev}</h1>
              <div className="text-muted">{book.autor}{book.rok && `, ${book.rok}`}{book.isbn && ` · ISBN ${book.isbn}`}</div>
              <Badge bg="secondary" className="me-2">{STATES[book.stav]}</Badge>
              {book.zanr && <Badge bg="info" text="dark" className="me-2">{GENRES[book.zanr]}</Badge>}
              <span className="text-warning">{stars(book.prumerneHodnoceni)}</span>
              {book.pocetZapisu > 0 && <small className="text-muted ms-2">ze {book.pocetZapisu} zápisů</small>}
            </div>
            <div>
              <Button as={Link} to={`/kniha/${id}/edit`} variant="outline-primary" className="me-2">Upravit</Button>
              <Button variant="outline-danger" onClick={removeBook}>Smazat</Button>
            </div>
          </div>
          {book.popis && <p>{book.popis}</p>}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h2 className="h5 m-0">Zápisy</h2>
            <Button size="sm" onClick={() => setModal({})}>Přidat zápis</Button>
          </div>
          <ListGroup>
            {book.zapisy.length === 0 && <ListGroup.Item className="text-muted">Zatím žádný zápis, přidejte první.</ListGroup.Item>}
            {book.zapisy.map((entry) => (
              <ListGroup.Item key={entry.id} className="d-flex justify-content-between">
                <div>
                  <span className="text-warning">{stars(entry.hodnoceni)}</span> <small className="text-muted">{entry.datum}</small>
                  {entry.poznamka
                    ? <div style={{ whiteSpace: "pre-wrap" }}><strong>Poznámka:</strong> {entry.poznamka}</div>
                    : <div className="text-muted"><em>Bez poznámky</em></div>}
                </div>
                <div>
                  <Button size="sm" variant="link" onClick={() => setModal({ entry })}>Upravit</Button>
                  <Button size="sm" variant="link" className="text-danger" onClick={() => removeEntry(entry.id)}>Smazat</Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          {modal && <EntryModal knihaId={id} entry={modal.entry} onClose={() => setModal(null)} onSaved={() => { setModal(null); reload(); }} onGone={() => navigate("/")} />}
        </>
      )}
    </Async>
  );
}
