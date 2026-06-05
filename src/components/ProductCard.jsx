import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <Card className="h-100 shadow-sm">
      {/* Fixed-height image area so all cards align */}
      <div
        style={{ height: "200px", display: "flex", alignItems: "center", padding: "1rem" }}
      >
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.title}
          style={{ maxHeight: "180px", objectFit: "contain" }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title style={{ fontSize: "0.95rem" }} className="mb-1">
          {/* Trim long titles to two lines */}
          {product.title.length > 60
            ? product.title.slice(0, 60) + "…"
            : product.title}
        </Card.Title>

        <Card.Text className="text-success fw-bold mb-3">
          ${product.price.toFixed(2)}
        </Card.Text>

        <Button
          variant="primary"
          className="mt-auto"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
