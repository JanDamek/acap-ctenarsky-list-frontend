import { Alert, Button, Spinner } from "react-bootstrap";
import { describeError } from "../errors.js";
import { TEXTS } from "../texts.js";

export default function Async({ status, error, onRetry, children }) {
  if (status === "pending") return <Spinner animation="border" role="status" />;
  if (status === "error") {
    return (
      <Alert variant="danger">
        {describeError(error)}
        {onRetry && <Button variant="link" className="p-0 ms-2 align-baseline" onClick={onRetry}>{TEXTS.reload}</Button>}
      </Alert>
    );
  }
  return children;
}
