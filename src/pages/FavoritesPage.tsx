import React from "react";
import { useFavorites } from "../components/FavoritesContext";
import { useCart } from "../components/CartContext";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

import "../assets/scss/pages/_Favoritespages.scss";

const FavoritesPage: React.FC = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const { addItem } = useCart();

  return (
    <div className="favorites-page">
      <h1 className="favorites-title">Favorilərim</h1>

      {favorites.length === 0 ? (
        <p className="favorites-empty">Favorilərdə heç nə yoxdur.</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((product) => (
            <div key={product.id} className="favorites-card">
              <img
                src={product.img}
                alt={product.title}
                className="favorites-img"
              />

              <h3 className="favorites-cardTitle">{product.title}</h3>
              <p className="favorites-price">{product.price} ₼</p>

            
              <button
                onClick={() => toggleFavorite(product)}
                className="favorites-btn favorites-btn--danger"
              >
                <Heart className="favorites-heart" fill="white" />
                Favoridən çıxart
              </button>

              <button
                onClick={() => addItem(product)}
                className="favorites-btn favorites-btn--primary"
              >
                Səbətə əlavə et
              </button>

           
              <Link to="/satis" className="favorites-link">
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

