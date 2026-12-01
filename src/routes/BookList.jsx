import { useMemo } from "react";
import { Badge, Button, Card, Col, Form, Row, ToggleButton, ButtonGroup } from "react-bootstrap";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import Async from "../components/Async.jsx";
import BookCover from "../components/BookCover.jsx";
import { GENRES, SORTS, STATES, sortBooks, stars } from "../constants.js";
import { useAsync } from "../useAsync.js";
import { TEXTS } from "../texts.js";

const ALL = "";

export default function BookList() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const state = params.get("state") ?? ALL;
  const genre = GENRES[params.get("genre")] ? params.get("genre") : ALL;
  const sortKey = SORTS[params.get("sort")] ? params.get("sort") : "newest";
  const updateParam = (name, value, fallback) => setParams((prev) => {
    const next = new URLSearchParams(prev);
    if (value === fallback) next.delete(name); else next.set(name, value);
    return next;
  }, { replace: true });
  const setStateFilter = (value) => updateParam("state", value, ALL);
  const setGenreFilter = (value) => updateParam("genre", value, ALL);
  const setSortKey = (value) => updateParam("sort", value, "newest");
  const { status, data, error, reload } = useAsync(api.bookList);
  const books = data?.itemList ?? [];
  const inGenre = (book) => !genre || book.genre === genre;
  const counts = useMemo(() => Object.fromEntries(Object.keys(STATES).map((key) => [key, books.filter((b) => b.state === key && inGenre(b)).length])), [books, genre]);
  const genreCounts = useMemo(() => Object.fromEntries(Object.keys(GENRES).map((key) => [key, books.filter((b) => b.genre === key && (!state || b.state === state)).length])), [books, state]);
  const visible = useMemo(() => sortBooks(books.filter((b) => (!state || b.state === state) && inGenre(b)), sortKey), [books, state, genre, sortKey]);
  const filters = [[ALL, TEXTS.list.all, books.filter(inGenre).length], ...Object.entries(STATES).map(([key, label]) => [key, label, counts[key]])];

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h1 className="h3 m-0">{TEXTS.list.heading}</h1></Col>
        <Col xs="auto"><Button as={Link} to="/books/new">{TEXTS.list.add}</Button></Col>
      </Row>
      <Row className="mb-3 g-2 align-items-center">
        <Col xs="12" md>
          <ButtonGroup aria-label={TEXTS.list.stateFilter} className="flex-wrap">
            {filters.map(([key, label, count]) => (
              <ToggleButton key={key || "all"} id={`filter-${key || "all"}`} type="radio" variant="outline-primary" name="state" value={key} checked={state === key} onChange={() => setStateFilter(key)}>
                {label} <Badge bg={state === key ? "light" : "secondary"} text={state === key ? "dark" : undefined}>{count}</Badge>
              </ToggleButton>
            ))}
          </ButtonGroup>
        </Col>
        <Col xs="12" md="auto">
          <Form.Select value={genre} onChange={(e) => setGenreFilter(e.target.value)} aria-label={TEXTS.list.genreFilter}>
            <option value={ALL}>{TEXTS.list.allGenres}</option>
            {Object.entries(GENRES).filter(([key]) => genreCounts[key] > 0 || key === genre).map(([key, label]) => <option key={key} value={key}>{label} ({genreCounts[key]})</option>)}
          </Form.Select>
        </Col>
        <Col xs="12" md="auto">
          <Form.Select value={sortKey} onChange={(e) => setSortKey(e.target.value)} aria-label={TEXTS.list.sortLabel}>
            {Object.entries(SORTS).map(([key, { label }]) => <option key={key} value={key}>{TEXTS.list.sortPrefix}{label}</option>)}
          </Form.Select>
        </Col>
      </Row>
      <Async status={status} error={error} onRetry={reload}>
        {visible.length === 0 && <p className="text-muted">{books.length ? TEXTS.list.noMatch : TEXTS.list.empty}</p>}
        <Row xs={1} md={2} lg={3} className="g-3">
          {visible.map((book) => (
            <Col key={book.id}>
              <Card as={Link} to={`/books/${book.id}`} state={{ listSearch: search }} className="h-100 text-decoration-none">
                <Card.Body className="d-flex gap-3">
                  <BookCover book={book} height={96} />
                  <div>
                  <Card.Title>{book.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{book.author}</Card.Subtitle>
                  <Badge bg="secondary" className="me-2">{STATES[book.state]}</Badge>
                  {book.genre && <Badge bg="info" text="dark" className="me-2">{GENRES[book.genre]}</Badge>}
                  <span className="text-warning">{stars(book.averageRating)}</span>
                  <small className="text-muted ms-2">{TEXTS.entry.countInList(book.entryCount)}</small>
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
