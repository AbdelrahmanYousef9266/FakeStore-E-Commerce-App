import { Container, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <Container className="py-5 text-center">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="display-4 fw-bold mb-3">Welcome to FakeStore</h1>
          <p className="lead text-muted mb-4">
            Browse our collection of products powered by the{" "}
            <a
              href="https://fakestoreapi.com"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none"
            >
              FakeStore API
            </a>
            . Explore products, view details, add new items, and practice full
            CRUD operations — all in one beginner-friendly app.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
