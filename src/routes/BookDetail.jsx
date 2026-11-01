import { useCallback, useState } from "react";
import { Badge, Button, ListGroup } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import Async from "../components/Async.jsx";
import EntryModal from "../components/EntryModal.jsx";
import { STATES, stars } from "../constants.js";
import { useAsync } from "../useAsync.js";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const loader = useCallback(() => api.bookGet(id), [id]);
  const { status, data: book, error, reload } = useAsync(loader);
  const [modal, setModal] = useState(null);

  const removeBook = async () => {
    if (!confirm("Opravdu smazat knihu i se všemi zápisy?")) return;
    await api.bookDelete(id);
    navigate("/");
  };
  const removeEntry = async (entryId) => {
    await api.entryDelete(entryId);
    reload();
  };

  return (
    <Async status={status} error={error}>
      {book && (
        <>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h1 className="h3 m-0">{book.nazev}</h1>
              <div className="text-muted">{book.autor}{book.rok && `, ${book.rok}`}{book.isbn && ` · ISBN ${book.isbn}`}</div>
              <Badge bg="secondary" className="me-2">{STATES[book.stav]}</Badge>
              <span className="text-warning">{stars(book.prumerneHodnoceni)}</span>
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
            {book.zapisy.length === 0 && <ListGroup.Item className="text-muted">Zatím žádné zápisy.</ListGroup.Item>}
            {book.zapisy.map((entry) => (
              <ListGroup.Item key={entry.id} className="d-flex justify-content-between">
                <div>
                  <span className="text-warning">{stars(entry.hodnoceni)}</span> <small className="text-muted">{entry.datum}</small>
                  <div>{entry.poznamka}</div>
                </div>
                <div>
                  <Button size="sm" variant="link" onClick={() => setModal({ entry })}>Upravit</Button>
                  <Button size="sm" variant="link" className="text-danger" onClick={() => removeEntry(entry.id)}>Smazat</Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          {modal && <EntryModal knihaId={id} entry={modal.entry} onClose={() => setModal(null)} onSaved={() => { setModal(null); reload(); }} />}
        </>
      )}
    </Async>
  );
}
