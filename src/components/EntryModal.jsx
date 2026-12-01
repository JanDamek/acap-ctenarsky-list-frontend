import { useState } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { api } from "../api.js";
import { describeError, errorKey } from "../errors.js";
import { TEXTS } from "../texts.js";

const GONE_REDIRECT_MS = 2500;

export default function EntryModal({ bookId, entry, onClose, onSaved, onGone }) {
  const [form, setForm] = useState({ rating: entry?.rating ?? 5, date: entry?.date ?? "", note: entry?.note ?? "" });
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const dtoIn = { rating: Number(form.rating), ...(form.date && { date: form.date }), note: form.note };
    try {
      await (entry ? api.entryUpdate({ ...dtoIn, id: entry.id }) : api.entryCreate({ ...dtoIn, bookId }));
      onSaved();
    } catch (err) {
      setError(err);
      if (errorKey(err) === "bookNotFound") setTimeout(onGone, GONE_REDIRECT_MS);
    }
  };

  return (
    <Modal show onHide={onClose}>
      <Form onSubmit={submit}>
        <Modal.Header closeButton><Modal.Title>{entry ? TEXTS.entry.edit : TEXTS.entry.create}</Modal.Title></Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{describeError(error)}</Alert>}
          <Form.Group className="mb-3" controlId="entry-rating">
            <Form.Label>{TEXTS.entry.rating}</Form.Label>
            <Form.Select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3" controlId="entry-date"><Form.Label>{TEXTS.entry.date}</Form.Label><Form.Control type="date" max={new Date().toLocaleDateString("sv-SE")} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Form.Group>
          <Form.Group controlId="entry-note"><Form.Label>{TEXTS.entry.note}</Form.Label><Form.Control as="textarea" rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose}>{TEXTS.cancel}</Button>
          <Button type="submit">{TEXTS.save}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
