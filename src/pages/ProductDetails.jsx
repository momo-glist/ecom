import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { useNavigate } from "react-router-dom";
import { useCard } from "../context/CardContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();
    const { addCard, cardItems } = useCard();

  useEffect(() => {
    const foundProduct = getProductById(id);

    if (!foundProduct) {
      navigate("/");
      return;
    }

    setProduct(foundProduct);
  }, [id, navigate]);

  if (!product) {
    return <div className="page">Chargement...</div>;
  }

    const productInCard = cardItems.find((item) => item.id === product.id);
    const productQuantityLabel = productInCard
      ? `${productInCard.quantity}`
      : "";

  return (
    <div className="page">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-detail-content">
            <h1 className="product-detail-title">{product.name}</h1>

            <p className="product-detail-price">${product.price}</p>

            <p className="product-detail-description">{product.description}</p>

            <button
              className="btn btn-primary"
              onClick={() => addCard(product.id)}
            >
              Add to cart {productQuantityLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}