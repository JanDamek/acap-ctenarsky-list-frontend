import { useEffect, useState } from "react";
import { Alert, Button, Form, InputGroup } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";
import { describeError } from "../errors.js";
import { GENRES, STATES } from "../constants.js";
import { TEXTS } from "../texts.js";

const EMPTY = { title: "", author: "", isbn: "", year: "", description: "", coverUrl: "", state: "want_to_read", genre: "" };
const OPTIONAL_KEYS = ["isbn", "year", "description", "coverUrl", "genre"];
const LOOKUP_KEYS = ["title", "author", "year", "description", "coverUrl"];

const toDtoIn = (form, isEdit) => Object.fromEntries(
  Object.entries(form)
    .filter(([key, value]) => value !== "" || (isEdit && OPTIONAL_KEYS.includes(key)))
    .map(([key, value]) => [key, value === "" ? null : key === "year" ? Number(value) : typeof value === "string" ? value.trim() : value]),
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
      navigate(`/books/${book.id ?? id}`);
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
      setLookupMessage(TEXTS.form.lookupDone);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <Form onSubmit={submit} style={{ maxWidth: 560 }}>
      <h1 className="h3">{id ? TEXTS.form.edit : TEXTS.form.create}</h1>
      {error && <Alert variant="danger">{describeError(error)}</Alert>}
      {lookupMessage && <Alert variant="success">{lookupMessage}</Alert>}
      <Form.Group className="mb-3" controlId="book-isbn">
        <Form.Label>{TEXTS.form.isbn}</Form.Label>
        <InputGroup>
          <Form.Control value={form.isbn} onChange={set("isbn")} />
          <Button variant="outline-secondary" disabled={!form.isbn.trim()} onClick={lookup}>{TEXTS.form.lookup}</Button>
        </InputGroup>
      </Form.Group>
      <Form.Group className="mb-3" controlId="book-title"><Form.Label>{TEXTS.form.title}</Form.Label><Form.Control required value={form.title} onChange={set("title")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-author"><Form.Label>{TEXTS.form.author}</Form.Label><Form.Control required value={form.author} onChange={set("author")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-year"><Form.Label>{TEXTS.form.year}</Form.Label><Form.Control type="number" value={form.year} onChange={set("year")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-description"><Form.Label>{TEXTS.form.description}</Form.Label><Form.Control as="textarea" rows={3} value={form.description} onChange={set("description")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-coverUrl"><Form.Label>{TEXTS.form.coverUrl}</Form.Label><Form.Control type="url" value={form.coverUrl} onChange={set("coverUrl")} /></Form.Group>
      <Form.Group className="mb-3" controlId="book-state">
        <Form.Label>{TEXTS.form.state}</Form.Label>
        <Form.Select value={form.state} onChange={set("state")}>
          {Object.entries(STATES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3" controlId="book-genre">
        <Form.Label>{TEXTS.form.genre}</Form.Label>
        <Form.Select value={form.genre} onChange={set("genre")}>
          <option value="">{TEXTS.form.genreNone}</option>
          {Object.entries(GENRES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Form.Select>
      </Form.Group>
      <Button type="submit" className="me-2">{TEXTS.save}</Button>
      <Button variant="outline-secondary" onClick={() => navigate(-1)}>{TEXTS.cancel}</Button>
    </Form>
  );
}
