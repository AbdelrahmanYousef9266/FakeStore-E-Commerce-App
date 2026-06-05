import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Form,
  Button,
  Alert,
  Spinner,
  Row,
  Col,
} from "react-bootstrap";
import { getProductById, updateProduct } from "../api/productApi";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Load existing product data into the form
  useEffect(() => {
    getProductById(id)
      .then((res) => {
        const { title, price, description, category } = res.data;
        setForm({ title, price: String(price), description, category });
      })
      .catch(() => setError("Failed to load product."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError(null);

    updateProduct(id, { ...form, price: parseFloat(form.price) })
      .then(() => setSuccess(true))
      .catch(() => setError("Failed to save changes. Please try again."))
      .finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p className="mt-3 text-muted">Loading product…</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Button
            variant="outline-secondary"
            className="mb-4"
            onClick={() => navigate(`/products/${id}`)}
          >
            ← Back to Product
          </Button>

          <h2 className="mb-3">Edit Product</h2>

          {/* Mock API notice */}
          <Alert variant="warning" className="mb-4">
            Note: FakeStore API is a mock — your changes will not actually be
            saved on the server.
          </Alert>

          {success && (
            <Alert variant="success" onClose={() => setSuccess(false)} dismissible>
              Product updated successfully!
            </Alert>
          )}

          {error && (
            <Alert variant="danger" onClose={() => setError(null)} dismissible>
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price ($)</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Category</Form.Label>
              <Form.Select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
                <option value="men's clothing">Men&apos;s Clothing</option>
                <option value="women's clothing">Women&apos;s Clothing</option>
              </Form.Select>
            </Form.Group>

            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Saving…
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default EditProduct;
