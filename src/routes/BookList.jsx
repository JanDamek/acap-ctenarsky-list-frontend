import { useCallback, useState } from "react";
import { Badge, Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import Async from "../components/Async.jsx";
import { STATES, stars } from "../constants.js";
import { useAsync } from "../useAsync.js";

export default function BookList() {
  const [stav, setStav] = useState("");
  const loader = useCallback(() => api.bookList(stav), [stav]);
  const { status, data, error } = useAsync(loader);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h1 className="h3 m-0">Moje knihy</h1></Col>
        <Col xs="auto">
          <Form.Select value={stav} onChange={(e) => setStav(e.target.value)} aria-label="Filtr podle stavu">
            <option value="">Všechny stavy</option>
            {Object.entries(STATES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </Form.Select>
        </Col>
        <Col xs="auto"><Button as={Link} to="/kniha/new">Přidat knihu</Button></Col>
      </Row>
      <Async status={status} error={error}>
        {data?.itemList.length === 0 && <p className="text-muted">Zatím tu nejsou žádné knihy.</p>}
        <Row xs={1} md={2} lg={3} className="g-3">
          {data?.itemList.map((book) => (
            <Col key={book.id}>
              <Card as={Link} to={`/kniha/${book.id}`} className="h-100 text-decoration-none">
                <Card.Body>
                  <Card.Title>{book.nazev}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{book.autor}</Card.Subtitle>
                  <Badge bg="secondary" className="me-2">{STATES[book.stav]}</Badge>
                  <span className="text-warning">{stars(book.prumerneHodnoceni)}</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Async>
    </>
  );
}
