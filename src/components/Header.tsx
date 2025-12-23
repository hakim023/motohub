import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ShoppingCart,
  Heart,
  User,
  MessageCircle,
  Motorbike,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "./CartContext";
import { useTranslation } from "react-i18next";
import { useFavorites } from "../components/FavoritesContext";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

import "../assets/scss/components/_header.scss";

interface HeaderProps {
  onCartClick: () => void;
}

type NavItem = { path: string; label: string };

function useClickOutside<T extends HTMLElement>(
  refs: React.RefObject<T | null>[],
  onOutside: () => void,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return;

    const onDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      const insideAny = refs.some((r) => r.current && r.current.contains(target));
      if (!insideAny) onOutside();
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [refs, onOutside, enabled]);
}


function MagneticButton({
  children,
  className,
  as = "button",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "button" | "div";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const [xy, setXy] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // “maqnit” miqdarı (istəsən artırarıq)
    setXy({ x: dx * 0.18, y: dy * 0.18 });
  };

  const onLeave = () => setXy({ x: 0, y: 0 });

  const Comp: any = as;

  return (
    <motion.div
      className={`magnetic-wrap ${className ?? ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
       ref={ref}
        className="magnetic-inner"
        animate={{ x: xy.x, y: xy.y }}
        transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.6 }}
      >
        <Comp className="magnetic-content">{children}</Comp>
      </motion.div>
    </motion.div>
  );
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const { t, i18n } = useTranslation();
  const reduceMotion = useReducedMotion();

  const [user, setUser] = useState<any>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const langRef = useRef<HTMLDivElement | null>(null);
const mobileRef = useRef<HTMLDivElement | null>(null);

  const navItems: NavItem[] = useMemo(
    () => [
      { path: "/accessories", label: t("accessories", "Aksesuarlar") },
      { path: "/satis", label: t("sales", "Satış") },
      { path: "/rent", label: t("rent", "İcarə") },
    ],
    [t]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return () => unsub();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // route dəyişəndə mobile menu bağlansın
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useClickOutside([langRef], () => setLangOpen(false), langOpen);
  useClickOutside([mobileRef], () => setMobileOpen(false), mobileOpen);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
  };

  // Active underline “slider”
  const navWrapRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, show: false });

  useLayoutEffect(() => {
    if (!user) return;
    const wrap = navWrapRef.current;
    if (!wrap) return;

    const active = wrap.querySelector<HTMLAnchorElement>(
      `a[data-path="${location.pathname}"]`
    );

    if (!active) {
      setIndicator((p) => ({ ...p, show: false }));
      return;
    }

    const wrapRect = wrap.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    setIndicator({
      left: aRect.left - wrapRect.left,
      width: aRect.width,
      show: true,
    });
  }, [location.pathname, user, navItems.length]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-top">
        {/* Left / Logo */}
        <div className="header-left" onClick={() => navigate("/")}>
          <motion.h1
            className="header-logo"
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
          >
            <span className="logo-badge">
              <Motorbike size={22} />
            </span>
            <span className="logo-text">Moto World</span>
          </motion.h1>
        </div>

        {/* Center / Nav */}
        {user && (
          <div className="header-nav-wrap" ref={navWrapRef}>
            <nav className="header-nav">
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    className="nav-item"
                    whileHover={reduceMotion ? undefined : { y: -1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <Link
                      to={item.path}
                      data-path={item.path}
                      className={`header-nav-link ${active ? "is-active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <AnimatePresence>
              {indicator.show && (
                <motion.div
                  className="nav-indicator"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, left: indicator.left, width: indicator.width }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                />
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Right */}
        <div className="header-right">
          {/* Mobile menu button */}
          {user && (
            <button
              className="header-icon-btn header-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Open menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}

          {user ? (
            <>
              <span className="header-user">
                <User size={18} /> {user.displayName || user.email}
              </span>

              <Link to="/chat" className="header-chip-btn">
                <MessageCircle size={18} /> {t("chat", "Chat")}
              </Link>

              <MagneticButton className="header-cta">
                <Link to="/add-listing" className="header-add-listing">
                  Elan əlavə et
                  <span className="cta-glow" />
                </Link>
              </MagneticButton>

              <Link to="/favorites" className="header-icon-btn" aria-label="Favorites">
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="badge-count">{favorites.length}</span>
                )}
              </Link>

              <button onClick={onCartClick} className="header-icon-btn" aria-label="Cart">
                <ShoppingCart size={20} />
                {totalItems > 0 && <span className="badge-count">{totalItems}</span>}
              </button>

              <div className="header-lang-wrapper" ref={langRef}>
                <button
                  onClick={() => setLangOpen((v) => !v)}
                  className="header-chip-btn header-lang-btn"
                  aria-label="Language"
                >
                  {i18n.language.toUpperCase()}
                  <span className={`chev ${langOpen ? "open" : ""}`} />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      className="header-lang-dropdown"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    >
                      {["az", "en", "ru"]
                        .filter((lng) => lng !== i18n.language)
                        .map((lng) => (
                          <button
                            key={lng}
                            className="header-lang-item"
                            onClick={() => changeLanguage(lng)}
                          >
                            {lng.toUpperCase()}
                          </button>
                        ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button onClick={handleLogout} className="header-danger-btn">
                Çıxış
              </button>
            </>
          ) : (
            <motion.div whileHover={reduceMotion ? undefined : { scale: 1.05 }}>
              <Link to="/login" className="header-primary-btn">
                Login
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {user && mobileOpen && (
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={mobileRef}
              className="mobile-drawer"
              initial={{ x: 24, opacity: 0, scale: 0.98 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 24, opacity: 0, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
            >
              <div className="mobile-drawer-head">
                <div className="mobile-title">
                  <span className="logo-badge">
                    <Motorbike size={18} />
                  </span>
                  <span>Moto World</span>
                </div>
                <button
                  className="header-icon-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-links">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`mobile-link ${
                      location.pathname === item.path ? "is-active" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <Link to="/chat" className="mobile-link">
                  {t("chat", "Chat")}
                </Link>

                <Link to="/add-listing" className="mobile-link mobile-cta">
                  Elan əlavə et
                </Link>

                <div className="mobile-row">
                  <Link to="/favorites" className="mobile-icon">
                    <Heart size={20} />
                    <span>Favorites</span>
                    {favorites.length > 0 && <span className="badge-count">{favorites.length}</span>}
                  </Link>

                  <button onClick={onCartClick} className="mobile-icon">
                    <ShoppingCart size={20} />
                    <span>Cart</span>
                    {totalItems > 0 && <span className="badge-count">{totalItems}</span>}
                  </button>
                </div>

                <div className="mobile-row">
                  <div className="mobile-lang">
                    <span>Lang</span>
                    <div className="mobile-lang-buttons">
                      {["az", "en", "ru"].map((lng) => (
                        <button
                          key={lng}
                          className={`chip ${i18n.language === lng ? "active" : ""}`}
                          onClick={() => changeLanguage(lng)}
                        >
                          {lng.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button onClick={handleLogout} className="mobile-logout">
                  Çıxış
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

