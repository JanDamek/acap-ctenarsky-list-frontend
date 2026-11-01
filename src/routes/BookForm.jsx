import { useEffect, useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import { STATES } from "../constants.js";

const EMPTY = { nazev: "", autor: "", isbn: "", rok: "", popis: "", stav: "chci_precist" };
const clean = (form) => Object.fromEntries(Object.entries(form).filter(([, v]) => v !== "").map(([k, v]) => [k, k === "rok" ? Number(v) : v]));

export default function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) api.bookGet(id).then((book) => setForm({ ...EMPTY, ...book }), setError);
  }, [id]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const book = id ? await api.bookUpdate({ ...clean(form), id }) : await api.bookCreate(clean(form));
      navigate(`/kniha/${book.id ?? id}`);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <Form onSubmit={submit} style={{ maxWidth: 560 }}>
      <h1 className="h3">{id ? "Upravit knihu" : "Přidat knihu"}</h1>
      {error && <Alert variant="danger">{error.message} ({error.code})</Alert>}
      <Form.Group className="mb-3"><Form.Label>Název *</Form.Label><Form.Control required value={form.nazev} onChange={set("nazev")} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Autor *</Form.Label><Form.Control required value={form.autor} onChange={set("autor")} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>ISBN</Form.Label><Form.Control value={form.isbn} onChange={set("isbn")} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Rok vydání</Form.Label><Form.Control type="number" value={form.rok} onChange={set("rok")} /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Popis</Form.Label><Form.Control as="textarea" rows={3} value={form.popis} onChange={set("popis")} /></Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Stav</Form.Label>
        <Form.Select value={form.stav} onChange={set("stav")}>
          {Object.entries(STATES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Form.Select>
      </Form.Group>
      <Button type="submit" className="me-2">Uložit</Button>
      <Button variant="outline-secondary" onClick={() => navigate(-1)}>Zrušit</Button>
    </Form>
  );
}
