import { useState } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { api } from "../api.js";
import { describeError, errorKey } from "../errors.js";

const GONE_REDIRECT_MS = 2500;

export default function EntryModal({ knihaId, entry, onClose, onSaved, onGone }) {
  const [form, setForm] = useState({ hodnoceni: entry?.hodnoceni ?? 5, datum: entry?.datum ?? "", poznamka: entry?.poznamka ?? "" });
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const dtoIn = { hodnoceni: Number(form.hodnoceni), ...(form.datum && { datum: form.datum }), poznamka: form.poznamka };
    try {
      await (entry ? api.entryUpdate({ ...dtoIn, id: entry.id }) : api.entryCreate({ ...dtoIn, knihaId }));
      onSaved();
    } catch (err) {
      setError(err);
      if (errorKey(err) === "bookNotFound") setTimeout(onGone, GONE_REDIRECT_MS);
    }
  };

  return (
    <Modal show onHide={onClose}>
      <Form onSubmit={submit}>
        <Modal.Header closeButton><Modal.Title>{entry ? "Upravit zápis" : "Nový zápis"}</Modal.Title></Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{describeError(error)}</Alert>}
          <Form.Group className="mb-3" controlId="entry-hodnoceni">
            <Form.Label>Hodnocení *</Form.Label>
            <Form.Select value={form.hodnoceni} onChange={(e) => setForm({ ...form, hodnoceni: e.target.value })}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3" controlId="entry-datum"><Form.Label>Datum</Form.Label><Form.Control type="date" max={new Date().toLocaleDateString("sv-SE")} value={form.datum} onChange={(e) => setForm({ ...form, datum: e.target.value })} /></Form.Group>
          <Form.Group controlId="entry-poznamka"><Form.Label>Poznámka</Form.Label><Form.Control as="textarea" rows={3} value={form.poznamka} onChange={(e) => setForm({ ...form, poznamka: e.target.value })} /></Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose}>Zrušit</Button>
          <Button type="submit">Uložit</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
