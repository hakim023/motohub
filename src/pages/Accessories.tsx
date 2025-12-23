import React, { useMemo, useState, useEffect } from "react";
import { motoAccessories as allProducts } from "../dataa/MotoAccessories";

import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

import "../assets/scss/pages/_accessories.scss";

type AnyProduct = {
  id: any;
  name?: string;
  title?: string;
  brand?: string;
  price: number;
  img?: string;
  
};

const Accessories: React.FC = () => {
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);

  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  // ⭐ FIREBASE-DƏN GƏLƏN AKSESUAR ELANLARI
  const [firebaseAccessories, setFirebaseAccessories] = useState<AnyProduct[]>(
    []
  );

  useEffect(() => {
    const fetchAcc = async () => {
      try {
        const snap = await getDocs(collection(db, "accessory_listings"));
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as AnyProduct[];

        setFirebaseAccessories(data);
      } catch (err) {
        console.log("Accessory fetch error:", err);
      }
    };

    fetchAcc();
  }, []);

  // ⭐ BÜTÜN AKSESUARLARI BİRLƏŞDİRİRİK
  const combinedProducts: Product[] = useMemo(
    () => [...(allProducts as any[]), ...firebaseAccessories],
    [firebaseAccessories]
  );

  // Brand-lar (All products + Firebase)
  const uniqueBrands = useMemo(() => {
    const brands = combinedProducts
      .map((p) => p.brand)
      .filter(Boolean) as string[];
    return Array.from(new Set(brands));
  }, [combinedProducts]);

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

    if (brandFilter !== "All") {
      list = list.filter((p) => p.brand === brandFilter);
    }

    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    return list;
  }, [search, brandFilter, priceRange, combinedProducts]);

  return (
    <div className="accessories">
      <h1 className="accessories__title"> Aksesuarlar</h1>

      {/* Filters */}
      <div className="accessories__filters">
        <input
          className="accessories__search"
          type="text"
          placeholder="Axtar: marka və ya məhsul"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="accessories__select"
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

        <div className="accessories__rangeWrap">
          <input
            className="accessories__range"
            type="range"
            min={0}
            max={1500}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          />
          <div className="accessories__rangeValue">{priceRange[1]} AZN</div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="accessories__grid">
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div key={p.id} layout className="accessories__card">
              <img
                className="accessories__img"
                src={p.img}
                alt={p.name || p.title || "Accessory"}
              />

              <div className="accessories__content">
                <h3 className="accessories__name">{p.name || p.title}</h3>
                <p className="accessories__price">{p.price} ₼</p>

                <button
                  className={`accessories__btn accessories__btn--fav ${
                    isFavorite(p.id) ? "is-fav" : ""
                  }`}
                  onClick={() => toggleFavorite(p)}
                >
                  <Heart
                    className="accessories__heart"
                    fill={isFavorite(p.id) ? "white" : "transparent"}
                  />
                  {isFavorite(p.id)
                    ? "Favoridən Sil"
                    : "Favorilərə əlavə et"}
                </button>

                <button
                  className="accessories__btn accessories__btn--cart"
                  onClick={() => addItem(p)}
                >
                  Səbətə əlavə et
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="accessories__empty">
          <p>Heç bir məhsul tapılmadı 😔</p>
        </div>
      )}
    </div>
  );
};

export default Accessories;
