import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Heart,
  User,
  MessageCircle,
  Motorbike,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useTranslation } from "react-i18next";
import { useFavorites } from "../components/FavoritesContext";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

// SCSS
import "../assets/scss/pages/_header.scss";
interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const { t, i18n } = useTranslation();

  const [user, setUser] = useState<any>(null);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
  };

  return (
    <header className="header">
      {/* YUXARI HISSƏ (LOGO + NAV + USER) */}
      <div className="header-top">
        {/* LOGO */}
        <div className="header-left" onClick={() => navigate("/")}>
          <motion.h1 whileHover={{ scale: 1.05 }} className="header-logo">
            <Motorbike size={40} /> Moto World
          </motion.h1>
        </div>

        {/* NAVIGATION */}
        {user && (
          <nav className="header-nav">
            {[
              { path: "/accessories", label: t("accessories", "Aksesuarlar") },
              { path: "/satis", label: t("sales", "Satış") },
              { path: "/rent", label: t("rent", "İcarə") },
            ].map((item) => (
              <motion.div key={item.path} whileHover={{ scale: 1.12 }}>
                <Link to={item.path} className="header-nav-link">
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        )}

        {/* RIGHT SIDE */}
        <div className="header-right">
          {user ? (
            <>
              <span className="header-user">
                <User /> {user.displayName || user.email}
              </span>

              <Link to="/chat" className="header-chat-btn">
                <MessageCircle /> {t("chat", "Chat")}
              </Link>

              <Link to="/add-listing" className="header-add-listing">
                Elan əlavə et
              </Link>

              {/* FAVORITES */}
              <Link to="/favorites" className="header-fav-btn">
                <Heart size={22} />
                {favorites.length > 0 && (
                  <span className="header-fav-count">{favorites.length}</span>
                )}
              </Link>

              {/* CART */}
              <div onClick={onCartClick} className="header-cart">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="header-cart-count">{totalItems}</span>
                )}
              </div>

              {/* LANGUAGE SWITCHER */}
              <div className="header-lang-wrapper">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="header-lang-btn"
                >
                  {i18n.language.toUpperCase()}
                </button>

                {langOpen && (
                  <div className="header-lang-dropdown">
                    {["az", "en", "ru"]
                      .filter((lng) => lng !== i18n.language)
                      .map((lng) => (
                        <div
                          key={lng}
                          className="header-lang-item"
                          onClick={() => changeLanguage(lng)}
                        >
                          {lng.toUpperCase()}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <button onClick={handleLogout} className="header-logout-btn">
                Çıxış
              </button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="header-login-btn"
            >
              <Link to="/login" className="header-login-link">
                Login
              </Link>
            </motion.button>
          )}
        </div>
      </div>

      {/* AŞAĞI HISSƏ – SLIDER ARTIQ HEADER-IN İÇİNDƏDİR */}
   
    </header>
  );
};

export default Header;

