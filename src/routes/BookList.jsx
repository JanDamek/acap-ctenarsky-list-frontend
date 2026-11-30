import { useMemo } from "react";
import { Badge, Button, Card, Col, Form, Row, ToggleButton, ButtonGroup } from "react-bootstrap";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import Async from "../components/Async.jsx";
import BookCover from "../components/BookCover.jsx";
import { GENRES, SORTS, STATES, sortBooks, stars } from "../constants.js";
import { useAsync } from "../useAsync.js";

const ALL = "";

export default function BookList() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const stav = params.get("stav") ?? ALL;
  const zanr = GENRES[params.get("zanr")] ? params.get("zanr") : ALL;
  const sortKey = SORTS[params.get("sort")] ? params.get("sort") : "newest";
  const updateParam = (name, value, fallback) => setParams((prev) => {
    const next = new URLSearchParams(prev);
    if (value === fallback) next.delete(name); else next.set(name, value);
    return next;
  }, { replace: true });
  const setStav = (value) => updateParam("stav", value, ALL);
  const setZanr = (value) => updateParam("zanr", value, ALL);
  const setSortKey = (value) => updateParam("sort", value, "newest");
  const { status, data, error, reload } = useAsync(api.bookList);
  const books = data?.itemList ?? [];
  const inGenre = (book) => !zanr || book.zanr === zanr;
  const counts = useMemo(() => Object.fromEntries(Object.keys(STATES).map((key) => [key, books.filter((b) => b.stav === key && inGenre(b)).length])), [books, zanr]);
  const genreCounts = useMemo(() => Object.fromEntries(Object.keys(GENRES).map((key) => [key, books.filter((b) => b.zanr === key && (!stav || b.stav === stav)).length])), [books, stav]);
  const visible = useMemo(() => sortBooks(books.filter((b) => (!stav || b.stav === stav) && inGenre(b)), sortKey), [books, stav, zanr, sortKey]);
  const filters = [[ALL, "Vše", books.filter(inGenre).length], ...Object.entries(STATES).map(([key, label]) => [key, label, counts[key]])];

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h1 className="h3 m-0">Moje knihy</h1></Col>
        <Col xs="auto"><Button as={Link} to="/kniha/new">Přidat knihu</Button></Col>
      </Row>
      <Row className="mb-3 g-2 align-items-center">
        <Col xs="12" md>
          <ButtonGroup aria-label="Filtr podle stavu" className="flex-wrap">
            {filters.map(([key, label, count]) => (
              <ToggleButton key={key || "all"} id={`filter-${key || "all"}`} type="radio" variant="outline-primary" name="stav" value={key} checked={stav === key} onChange={() => setStav(key)}>
                {label} <Badge bg={stav === key ? "light" : "secondary"} text={stav === key ? "dark" : undefined}>{count}</Badge>
              </ToggleButton>
            ))}
          </ButtonGroup>
        </Col>
        <Col xs="12" md="auto">
          <Form.Select value={zanr} onChange={(e) => setZanr(e.target.value)} aria-label="Filtr podle žánru">
            <option value={ALL}>Žánr: všechny</option>
            {Object.entries(GENRES).filter(([key]) => genreCounts[key] > 0 || key === zanr).map(([key, label]) => <option key={key} value={key}>{label} ({genreCounts[key]})</option>)}
          </Form.Select>
        </Col>
        <Col xs="12" md="auto">
          <Form.Select value={sortKey} onChange={(e) => setSortKey(e.target.value)} aria-label="Řazení knih">
            {Object.entries(SORTS).map(([key, { label }]) => <option key={key} value={key}>Řadit: {label}</option>)}
          </Form.Select>
        </Col>
      </Row>
      <Async status={status} error={error} onRetry={reload}>
        {visible.length === 0 && <p className="text-muted">{books.length ? "Žádná kniha neodpovídá zvoleným filtrům." : "Zatím tu nejsou žádné knihy."}</p>}
        <Row xs={1} md={2} lg={3} className="g-3">
          {visible.map((book) => (
            <Col key={book.id}>
              <Card as={Link} to={`/kniha/${book.id}`} state={{ listSearch: search }} className="h-100 text-decoration-none">
                <Card.Body className="d-flex gap-3">
                  <BookCover book={book} height={96} />
                  <div>
                  <Card.Title>{book.nazev}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{book.autor}</Card.Subtitle>
                  <Badge bg="secondary" className="me-2">{STATES[book.stav]}</Badge>
                  {book.zanr && <Badge bg="info" text="dark" className="me-2">{GENRES[book.zanr]}</Badge>}
                  <span className="text-warning">{stars(book.prumerneHodnoceni)}</span>
                  <small className="text-muted ms-2">({book.pocetZapisu} zápisů)</small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Async>
    </>
  );
}
