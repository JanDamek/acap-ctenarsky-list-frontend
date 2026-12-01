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
import { TEXTS } from "../texts.js";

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
    if (!confirm(TEXTS.detail.confirmRemove)) return;
    await api.bookDelete(id);
    navigate(listPath);
  });
  const removeEntry = (entryId) => attempt(async () => {
    await api.entryDelete(entryId);
    reload();
  });

  if (status === "error" && isNotFound(error)) {
    return <Alert variant="warning">{TEXTS.detail.notFound} <Link to={listPath}>{TEXTS.detail.backToBooks}</Link></Alert>;
  }

  return (
    <Async status={status} error={error} onRetry={reload}>
      {book && (
        <>
          <Button as={Link} to={listPath} variant="outline-secondary" size="sm" className="mb-3">{TEXTS.detail.back}</Button>
          {actionError && <Alert variant="danger">{describeError(actionError)}</Alert>}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <BookCover book={book} height={160} />
            <div className="flex-grow-1 mx-3">
              <h1 className="h3 m-0">{book.title}</h1>
              <div className="text-muted">{book.author}{book.year && `, ${book.year}`}{book.isbn && ` · ISBN ${book.isbn}`}</div>
              <Badge bg="secondary" className="me-2">{STATES[book.state]}</Badge>
              {book.genre && <Badge bg="info" text="dark" className="me-2">{GENRES[book.genre]}</Badge>}
              <span className="text-warning">{stars(book.averageRating)}</span>
              {book.entryCount > 0 && <small className="text-muted ms-2">{TEXTS.entry.countOfBook(book.entryCount)}</small>}
            </div>
            <div>
              <Button as={Link} to={`/books/${id}/edit`} variant="outline-primary" className="me-2">{TEXTS.edit}</Button>
              <Button variant="outline-danger" onClick={removeBook}>{TEXTS.remove}</Button>
            </div>
          </div>
          {book.description && <p>{book.description}</p>}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h2 className="h5 m-0">{TEXTS.entry.heading}</h2>
            <Button size="sm" onClick={() => setModal({})}>{TEXTS.entry.add}</Button>
          </div>
          <ListGroup>
            {book.entries.length === 0 && <ListGroup.Item className="text-muted">{TEXTS.entry.none}</ListGroup.Item>}
            {book.entries.map((entry) => (
              <ListGroup.Item key={entry.id} className="d-flex justify-content-between">
                <div>
                  <span className="text-warning">{stars(entry.rating)}</span> <small className="text-muted">{entry.date}</small>
                  {entry.note
                    ? <div style={{ whiteSpace: "pre-wrap" }}><strong>{TEXTS.entry.notePrefix}</strong> {entry.note}</div>
                    : <div className="text-muted"><em>{TEXTS.entry.noNote}</em></div>}
                </div>
                <div>
                  <Button size="sm" variant="link" onClick={() => setModal({ entry })}>{TEXTS.edit}</Button>
                  <Button size="sm" variant="link" className="text-danger" onClick={() => removeEntry(entry.id)}>{TEXTS.remove}</Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          {modal && <EntryModal bookId={id} entry={modal.entry} onClose={() => setModal(null)} onSaved={() => { setModal(null); reload(); }} onGone={() => navigate("/")} />}
        </>
      )}
    </Async>
  );
}
