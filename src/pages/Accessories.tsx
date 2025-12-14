import React, { useMemo, useState, useEffect } from "react";
import { motoAccessories as allProducts } from "../dataa/MotoAccessories";

import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

const Accessories: React.FC = () => {
  const uniqueBrands = useMemo(
    () => Array.from(new Set(allProducts.map((p) => p.brand))),
    []
  );

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);

  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  // ⭐ FIREBASE-DƏN GƏLƏN AKSESUAR ELANLARI
  const [firebaseAccessories, setFirebaseAccessories] = useState<any[]>([]);

  useEffect(() => {
    const fetchAcc = async () => {
      try {
        const snap = await getDocs(collection(db, "accessory_listings"));
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFirebaseAccessories(data);
      } catch (err) {
        console.log("Accessory fetch error:", err);
      }
    };

    fetchAcc();
  }, []);

  // ⭐ BÜTÜN AKSESUARLARI BİRLƏŞDİRİRİK
  const combinedProducts = [...allProducts, ...firebaseAccessories];

  // Filter
  const filtered = useMemo(() => {
    let list = combinedProducts;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.title?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      );
    }

    if (brandFilter !== "All")
      list = list.filter((p) => p.brand === brandFilter);

    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    return list;
  }, [search, brandFilter, priceRange, firebaseAccessories]);

  return (
    <div
      style={{
        padding: 40,
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      {/* ---- Header ---- */}
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>🛠️ Aksesuarlar</h1>

      {/* ---- Filters ---- */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 15,
          marginBottom: 30,
        }}
      >
        <input
          type="text"
          placeholder="Axtar: marka və ya məhsul"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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

        <input
          type="range"
          min={0}
          max={1500}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
        />
        <div>{priceRange[1]} AZN</div>
      </div>

      {/* ---- Product Grid ---- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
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
              {/* Şəkil */}
              <img
                src={p.img}
                alt={p.name || p.title}
                style={{ width: "100%", height: 180, objectFit: "cover" }}
              />

              <div style={{ padding: 15 }}>
                <h3>{p.name || p.title}</h3>
                <p style={{ color: "#f97316", fontWeight: 700 }}>
                  {p.price} ₼
                </p>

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
                  {isFavorite(p.id)
                    ? "Favoridən Sil"
                    : "Favorilərə əlavə et"}
                </button>

                {/* 🔵 SƏBƏT BUTTON */}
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
          <p>Heç bir məhsul tapılmadı 😔</p>
        </div>
      )}
    </div>
  );
};

export default Accessories;
