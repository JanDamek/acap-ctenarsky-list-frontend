import { Container, Navbar } from "react-bootstrap";
import { Link, Route, Routes } from "react-router-dom";
import BookList from "./routes/BookList.jsx";
import BookDetail from "./routes/BookDetail.jsx";
import BookForm from "./routes/BookForm.jsx";

export default function App() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">📚 Čtenářský list</Navbar.Brand>
        </Container>
      </Navbar>
      <Container>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/kniha/new" element={<BookForm />} />
          <Route path="/kniha/:id" element={<BookDetail />} />
          <Route path="/kniha/:id/edit" element={<BookForm />} />
          <Route path="*" element={<p>Stránka neexistuje.</p>} />
        </Routes>
      </Container>
    </>
  );
}
