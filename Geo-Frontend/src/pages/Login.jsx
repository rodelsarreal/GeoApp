import { useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    setSubmitting(true);
    try {
      const res = await axios.post(
        "http://localhost:8000/api/login",
        { email, password }
      );

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      window.location.href = "/home";
    } catch {
        setError("Invalid credentials. Please try again.");
    } finally {
        setSubmitting(false);
    }
  };

  const canSubmit = email.trim() !== "" && password.trim() !== "" && !submitting;

  const onSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) login();
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col>
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <div className="mb-3 text-center">
                <h3 className="mb-1 fw-semibold">Login</h3>
              </div>

              {error && (
                <Alert variant="danger" className="mb-3" onClose={() => setError("")} dismissible>
                  {error}
                </Alert>
              )}

              <Form onSubmit={onSubmit}>
                <Form.Group className="mb-3" controlId="loginEmail">
                  <Form.Label className="fw-medium">Email</Form.Label>
                  <InputGroup>
                    <InputGroup.Text id="email-addon">
                      <i className="bi bi-envelope"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="email"
                      placeholder="sampleuser@mail.com"
                      aria-label="Email"
                      aria-describedby="email-addon"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </InputGroup>
                </Form.Group>

                <Form.Group className="mb-3" controlId="loginPassword">
                  <Form.Label className="fw-medium">Password</Form.Label>
                  <InputGroup>
                    <InputGroup.Text id="password-addon">
                      <i className="bi bi-lock"></i>
                    </InputGroup.Text>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      aria-label="Password"
                      aria-describedby="password-addon"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                  </InputGroup>
                </Form.Group>

                <div className="d-grid mt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={!canSubmit}
                    className="py-2"
                  >
                    {submitting ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Signing in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}