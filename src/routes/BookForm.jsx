import { useEffect, useState } from "react";
import { Alert, Button, Form, InputGroup } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import { describeError } from "../errors.js";
import { GENRES, STATES } from "../constants.js";

const EMPTY = { nazev: "", autor: "", isbn: "", rok: "", popis: "", obalkaUrl: "", stav: "chci_precist", zanr: "" };
const OPTIONAL_KEYS = ["isbn", "rok", "popis", "obalkaUrl", "zanr"];
const LOOKUP_KEYS = ["nazev", "autor", "rok", "popis", "obalkaUrl"];

const toDtoIn = (form, isEdit) => Object.fromEntries(
  Object.entries(form)
    .filter(([key, value]) => value !== "" || (isEdit && OPTIONAL_KEYS.includes(key)))
    .map(([key, value]) => [key, value === "" ? null : key === "rok" ? Number(value) : typeof value === "string" ? value.trim() : value]),
);

export default function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [lookupMessage, setLookupMessage] = useState(null);

  useEffect(() => {
    if (id) api.bookGet(id).then((book) => setForm(Object.fromEntries(Object.entries(EMPTY).map(([key, empty]) => [key, book[key] ?? empty]))), setError);
  }, [id]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const book = id ? await api.bookUpdate({ ...toDtoIn(form, true), id }) : await api.bookCreate(toDtoIn(form, false));
      navigate(`/kniha/${book.id ?? id}`);
    } catch (err) {
      setError(err);
    }
  };
  const lookup = async () => {
    setError(null);
    setLookupMessage(null);
    try {
      const found = await api.bookLookupIsbn(form.isbn.trim());
      setForm({ ...form, ...Object.fromEntries(LOOKUP_KEYS.filter((key) => found[key] !== undefined).map((key) => [key, String(found[key])])) });
      setLookupMessage("Údaje byly předvyplněny podle ISBN, zkontrolujte je a uložte.");
    } catch (err) {
      setError(err);
    }
  };

  return (
    <Form onSubmit={submit} style={{ maxWidth: 560 }}>
      <h1 className="h3">{id ? "Upravit knihu" : "Přidat knihu"}</h1>
      {error && <Alert variant="danger">{describeError(error)}</Alert>}
      {lookupMessage && <Alert variant="success">{lookupMessage}</Alert>}
      <Form.Group className="mb-3" controlId="book-isbn">
        <Form.Label>ISBN</Form.Label>
        <InputGroup>
          <Form.Control value={form.isbn} onChange={set("isbn")} />
          <Button variant="outline-secondary" disabled={!form.isbn.trim()} onClick={lookup}>Načíst podle ISBN</Button>
        </InputGroup>
      </Form.Group>
      <Form.Group className="mb-3" controlId="book-nazev"><Form.Label>Název *</Form.Label><Form.Control required value={form.nazev} onChange={set("nazev")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-autor"><Form.Label>Autor *</Form.Label><Form.Control required value={form.autor} onChange={set("autor")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-rok"><Form.Label>Rok vydání</Form.Label><Form.Control type="number" value={form.rok} onChange={set("rok")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-popis"><Form.Label>Popis</Form.Label><Form.Control as="textarea" rows={3} value={form.popis} onChange={set("popis")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-obalkaUrl"><Form.Label>Odkaz na obálku</Form.Label><Form.Control type="url" value={form.obalkaUrl} onChange={set("obalkaUrl")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-stav">
        <Form.Label>Stav</Form.Label>
        <Form.Select value={form.stav} onChange={set("stav")}>
          {Object.entries(STATES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3" controlId="book-zanr">
        <Form.Label>Žánr</Form.Label>
        <Form.Select value={form.zanr} onChange={set("zanr")}>
          <option value="">Neuvedeno</option>
          {Object.entries(GENRES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Form.Select>
      </Form.Group>
      <Button type="submit" className="me-2">Uložit</Button>
      <Button variant="outline-secondary" onClick={() => navigate(-1)}>Zrušit</Button>
    </Form>
  );
}
