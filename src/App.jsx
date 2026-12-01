import { Container, Navbar } from "react-bootstrap";
import { Link, Route, Routes } from "react-router-dom";
import BookList from "./routes/BookList.jsx";
import BookDetail from "./routes/BookDetail.jsx";
import BookForm from "./routes/BookForm.jsx";
import { TEXTS } from "./texts.js";

export default function App() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">{TEXTS.appTitle}</Navbar.Brand>
        </Container>
      </Navbar>
      <Container>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/new" element={<BookForm />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/books/:id/edit" element={<BookForm />} />
          <Route path="*" element={<p>{TEXTS.pageNotFound}</p>} />
        </Routes>
      </Container>
    </>
  );
}
