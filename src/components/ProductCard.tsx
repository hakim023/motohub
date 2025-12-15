import React from "react";
import { useCart } from "./CartContext";
import { useFavorites } from "./FavoritesContext";
import type { Product } from "../components/Product";

import "../assets/scss/components/_productCard.scss";

interface Props {
  product: Product;
  isFavorite: boolean;
  onToggleFav: (id: number) => void;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { addItem } = useCart();
  const { toggleFavorite } = useFavorites();

  return (
    <div className="product-card">
      <button
        className="product-favBtn"
        onClick={() => toggleFavorite(product)}
        aria-label="favori"
      >
        
      </button>

      <img
        src={product.img}
        alt={product.title}
        className="product-img"
      />

      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">{product.price} ₼</p>

      <button
        className="product-btn"
        onClick={() => addItem(product, 1)}
      >
        Səbətə əlavə et
      </button>
    </div>
  );
};

export default ProductCard;
