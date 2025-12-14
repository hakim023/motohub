import React, { useMemo, useState, useEffect } from "react";
import { products as initialProducts } from "../components/Product";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";
import { Heart } from "lucide-react";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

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

  // =============================
  // FIREBASE SALES ELANLARI
  // =============================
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

  // =============================
  // FILTERLƏR + BİRLEŞDİRİLMİŞ LİST
  // =============================
  const filtered = useMemo(() => {
    let list = [...initialProducts, ...listings]; // ⭐ Firebase + Local data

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
    <div style={{ padding: 40, background: "#0f172a", minHeight: "100vh", color: "white" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>🛒 Motosiklet Satış</h1>

      {/* ======== FİLTRLƏR ========== */}
      <div style={{ display: "flex", justifyContent: "center", gap: 15, marginBottom: 30 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Axtar: model və ya marka"
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #475569",
            background: "#1e293b",
            color: "white",
            width: 200,
          }}
        />

        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            background: "#1e293b",
            color: "white",
            border: "1px solid #475569",
          }}
        >
          <option value="All">Bütün markalar</option>
          {uniqueBrands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          style={{
            padding: 10,
            borderRadius: 8,
            background: "#1e293b",
            color: "white",
            border: "1px solid #475569",
          }}
        >
          <option value="relevance">Sıralama</option>
          <option value="price-asc">Qiymət: aşağı → yüksək</option>
          <option value="price-desc">Qiymət: yüksək → aşağı</option>
          <option value="mileage-asc">Yürüş: aşağı → yüksək</option>
          <option value="mileage-desc">Yürüş: yüksək → aşağı</option>
        </select>
      </div>

      {/* ======== MƏHSUL LİSTİ ========== */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 25,
        }}
      >
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              style={{
                background: "#1e293b",
                borderRadius: 12,
                boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
                overflow: "hidden",
                paddingBottom: 15,
              }}
            >
              <img
                src={p.img}
                alt={p.title}
                style={{ width: "100%", height: 180, objectFit: "cover" }}
              />

              <div style={{ padding: 15 }}>
                <h3>{p.title}</h3>
                <p style={{ color: "#f97316", fontWeight: 700 }}>{p.price} ₼</p>

                {/* ❤️ FAVORİ BUTTON */}
                <button
                  onClick={() => toggleFavorite(p)}
                  style={{
                    marginTop: 10,
                    width: "100%",
                    padding: 10,
                    borderRadius: 8,
                    border: "none",
                    background: isFavorite(p.id) ? "#dc2626" : "#ef4444",
                    color: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Heart fill={isFavorite(p.id) ? "white" : "transparent"} />
                  {isFavorite(p.id) ? "Favoridən Sil" : "Favorilərə əlavə et"}
                </button>

                {/* 🔵 SƏBƏTƏ ƏLAVƏ ET */}
                <button
                  onClick={() => addItem(p)}
                  style={{
                    marginTop: 10,
                    width: "100%",
                    padding: 10,
                    borderRadius: 8,
                    border: "none",
                    background: "#1d4ed8",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Səbətə əlavə et
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p>Heç bir motosiklet tapılmadı 😔</p>
        </div>
      )}
    </div>
  );
};

export default Sales;
