import React from "react";
import { useFavorites } from "../components/FavoritesContext";
import { useCart } from "../components/CartContext";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const FavoritesPage: React.FC = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const { addItem } = useCart();

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "60vh",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>Favorilərim</h1>

      {favorites.length === 0 ? (
        <p style={{ opacity: 0.7 }}>Favorilərdə heç nə yoxdur.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: 20,
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          }}
        >
          {favorites.map((product) => (
            <div
              key={product.id}
              style={{
                background: "#1e293b",
                padding: 20,
                borderRadius: 10,
                boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={product.img}
                alt={product.title}
                style={{
                  width: "100%",
                  height: 160,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />

              <h3 style={{ marginTop: 10 }}>{product.title}</h3>
              <p style={{ opacity: 0.8 }}>{product.price} ₼</p>

              {/* ⭐ FAVORİDƏN ÇIXART */}
              <button
                onClick={() => toggleFavorite(product)}
                style={{
                  marginTop: 10,
                  padding: "10px 14px",
                  background: "#dc2626",
                  borderRadius: 8,
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <Heart fill="white" /> Favoridən çıxart
              </button>

              {/* 🛒 SƏBƏTƏ ƏLAVƏ ET */}
              <button
                onClick={() => addItem(product)}
                style={{
                  marginTop: 10,
                  padding: "10px 14px",
                  background: "#1d4ed8",
                  borderRadius: 8,
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Səbətə əlavə et
              </button>

              {/* 🛒 Məhsula bax */}
              <Link
                to="/satis"
                style={{
                  marginTop: 10,
                  padding: "8px 14px",
                  background: "#2563eb",
                  borderRadius: 8,
                  color: "white",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Məhsula bax
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
