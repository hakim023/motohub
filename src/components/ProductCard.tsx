import React from "react";

import { useCart } from "./CartContext";



import type { Product } from "../components/Product";
import { useFavorites } from "./FavoritesContext";






interface Props {
  product: Product;
    
    isFavorite: boolean;
  onToggleFav: (id: number) => void;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { addItem } = useCart();
  const { toggleFavorite } = useFavorites();

  return (
    <div style={cardStyle}>
      <img src={product.img} alt={product.title} style={{ width: "100%", borderRadius: 8 }} />
      <h3 style={{ margin: "10px 0 4px" }}>{product.title}</h3>
      <p style={{ margin: 0, fontWeight: 700 }}>{product.price} ₼</p>
      <button
        style={btnStyle}
        onClick={() => addItem(product, 1)}
      >
        Səbətə əlavə et
      </button>
      <button
  onClick={() => toggleFavorite(product)}
  style={{
    background: "transparent",
    border: "none",
    cursor: "pointer",
    position: "absolute",
    right: 10,
    top: 10,
  }}
  
>
  {/* <Heart
    size={24}
    color={isFavorite(product.id) ? "red" : "white"}
    fill={isFavorite(product.id) ? "red" : "none"}
  /> */}
</button>
    </div>
  );
};

export default ProductCard;

const cardStyle: React.CSSProperties = {
  width: 300,
  padding: 16,
  borderRadius: 10,
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  background: "#fff",
  display: "flex",
  flexDirection: "column",
  gap: 8,
};

const btnStyle: React.CSSProperties = {
  marginTop: 10,
  padding: "10px 14px",
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
  background: "#ff6b35",
  color: "#fff",
  fontWeight: 700,
};
