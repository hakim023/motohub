import React, { useMemo, useState, useEffect } from "react";
import { products as initialProducts } from "../components/Product";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";
import { Heart } from "lucide-react";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

import "../assets/scss/pages/_sales.scss";

const Sales: React.FC = () => {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [listings, setListings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [maxMileage, setMaxMileage] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [sortBy, setSortBy] = useState<
    "relevance" | "price-asc" | "price-desc" | "mileage-asc" | "mileage-desc"
  >("relevance");

  const uniqueBrands = useMemo(
    () => Array.from(new Set(initialProducts.map((p) => p.brand))),
    []
  );

  useEffect(() => {
    const loadListings = async () => {
      try {
        const snap = await getDocs(collection(db, "sales_listings"));
        const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setListings(arr);
      } catch (err) {
        console.error("Sales listings yüklenmədi:", err);
      }
    };

    loadListings();
  }, []);

  const filtered = useMemo(() => {
    let list = [...initialProducts, ...listings];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      );
    }

    if (brandFilter !== "All") {
      list = list.filter((p) => p.brand === brandFilter);
    }

    if (maxMileage !== null) {
      list = list.filter((p) => p.mileage <= maxMileage);
    }

    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "mileage-asc":
        list.sort((a, b) => (a.mileage || 0) - (b.mileage || 0));
        break;
      case "mileage-desc":
        list.sort((a, b) => (b.mileage || 0) - (a.mileage || 0));
        break;
    }

    return list;
  }, [search, brandFilter, maxMileage, priceRange, sortBy, listings]);

  return (
    <div className="sales-page">
      <h1 className="sales-title">🛒 Motosiklet Satış</h1>

      {/* ======== FİLTRLƏR ========== */}
      <div className="sales-filters">
        <input
          className="sales-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Axtar: model və ya marka"
        />

        <select
          className="sales-select"
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
        >
          <option value="All">Bütün markalar</option>
          {uniqueBrands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          className="sales-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
        >
          <option value="relevance">Sıralama</option>
          <option value="price-asc">Qiymət: aşağı → yüksək</option>
          <option value="price-desc">Qiymət: yüksək → aşağı</option>
          <option value="mileage-asc">Yürüş: aşağı → yüksək</option>
          <option value="mileage-desc">Yürüş: yüksək → aşağı</option>
        </select>
      </div>

      {/* ======== MƏHSUL LİSTİ ========== */}
      <div className="sales-grid">
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div key={p.id} layout className="sales-card">
              <img src={p.img} alt={p.title} className="sales-img" />

              <div className="sales-body">
                <h3 className="sales-cardTitle">{p.title}</h3>
                <p className="sales-price">{p.price} ₼</p>

                {/* ❤️ FAVORİ BUTTON */}
                <button
                  onClick={() => toggleFavorite(p)}
                  className={`sales-btn sales-btn--fav ${
                    isFavorite(p.id) ? "is-fav" : ""
                  }`}
                >
                  <Heart
                    className="sales-heart"
                    fill={isFavorite(p.id) ? "white" : "transparent"}
                  />
                  {isFavorite(p.id) ? "Favoridən Sil" : "Favorilərə əlavə et"}
                </button>

                {/* 🔵 SƏBƏTƏ ƏLAVƏ ET */}
                <button
                  onClick={() => addItem(p)}
                  className="sales-btn sales-btn--cart"
                >
                  Səbətə əlavə et
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="sales-empty">
          <p>Heç bir motosiklet tapılmadı 😔</p>
        </div>
      )}
    </div>
  );
};

export default Sales;
