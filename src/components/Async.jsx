import { Alert, Spinner } from "react-bootstrap";

export default function Async({ status, error, children }) {
  if (status === "pending") return <Spinner animation="border" role="status" />;
  if (status === "error") return <Alert variant="danger">Chyba: {error.message} ({error.code})</Alert>;
  return children;
}
