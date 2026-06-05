import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Spinner,
  Alert,
  Button,
  Badge,
  Modal,
} from "react-bootstrap";
import { getProductById, deleteProduct } from "../api/productApi";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Delete modal state
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    getProductById(id)
      .then((res) => setProduct(res.data))
      .catch(() => setError("Product not found or failed to load."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    setDeleting(true);
    setDeleteError(null);
    deleteProduct(id)
      .then(() => {
        setShowModal(false);
        navigate("/products");
      })
      .catch(() => {
        setDeleteError("Delete failed. Please try again.");
        setDeleting(false);
      });
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p className="mt-3 text-muted">Loading product…</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate("/products")}>
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button
        variant="outline-secondary"
        className="mb-4"
        onClick={() => navigate("/products")}
      >
        ← Back to Products
      </Button>

      {/* FakeStore API note */}
      <Alert variant="info" className="mb-4">
        Note: FakeStore API is a mock API. Deletes and edits do not actually
        persist on the server.
      </Alert>

      <Row className="g-4 align-items-start">
        {/* Product image */}
        <Col md={4} className="text-center">
          <img
            src={product.image}
            alt={product.title}
            style={{ maxWidth: "100%", maxHeight: "300px", objectFit: "contain" }}
          />
        </Col>

        {/* Product info */}
        <Col md={8}>
          <Badge bg="secondary" className="mb-2 text-capitalize">
            {product.category}
          </Badge>
          <h2 className="mb-2">{product.title}</h2>
          <h4 className="text-success mb-3">${product.price.toFixed(2)}</h4>
          <p className="text-muted">{product.description}</p>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <Button variant="success" disabled>
              Add to Cart
            </Button>
            <Button
              variant="warning"
              onClick={() => navigate(`/edit-product/${id}`)}
            >
              Edit
            </Button>
            <Button variant="danger" onClick={() => setShowModal(true)}>
              Delete
            </Button>
          </div>
        </Col>
      </Row>

      {/* Delete confirmation modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{product.title}</strong>?
          {deleteError && (
            <Alert variant="danger" className="mt-3 mb-0">
              {deleteError}
            </Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting…" : "Yes, Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ProductDetails;
