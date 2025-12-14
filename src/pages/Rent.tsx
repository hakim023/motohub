import React, { useState, useEffect } from "react";
import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
const rentProducts = [
  { id: 1, title: "Kawasaki ZX-6R", price: 80, img: "https://i.imgur.com/3qZrYrM.jpg" },
  { id: 2, title: "Honda CBR 600RR", price: 90, img: "data:image/jpeg;base64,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" },
  { id: 3, title: "Yamaha YZF-R6", price: 85, img: "data:image/jpeg;base64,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" },
];
const Rent: React.FC = () => {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  // ⭐ Firebase-dən gələn elanlar
  const [listings, setListings] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [filterBrand, setFilterBrand] = useState("All");

  // 🔥 Firebase-dən elanları yığ
  useEffect(() => {
    const fetchRentListings = async () => {
      const snap = await getDocs(collection(db, "rent_listings"));
      const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setListings(data);
    };

    fetchRentListings();
  }, []);

  // 🔥 Hazır və Firebase məhsullarını birləşdir
  const allRentProducts = [...rentProducts, ...listings];

  // 🔎 Filtrləmə
  const filtered = allRentProducts.filter(
    (p) =>
      (filterBrand === "All" ||
        p.title.toLowerCase().includes(filterBrand.toLowerCase())) &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 40, background: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30, fontSize: 32 }}>
        Motosiklet İcarəsi
      </h1>

      {/* 🔎 Filtrlər */}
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
          placeholder="Axtar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
            width: 200,
          }}
        />
        

        <select
          value={filterBrand}
          onChange={(e) => setFilterBrand(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        >
          <option value="All">Bütün modellər</option>
          <option value="Kawasaki">Kawasaki</option>
          <option value="Honda">Honda</option>
          <option value="Yamaha">Yamaha</option>
          <option value="Suzuki">Suzuki</option>
          <option value="Ducati">Ducati</option>
          <option value="BMW">BMW</option>
          <option value="KTM">KTM</option>
          <option value="Triumph">Triumph</option>
          <option value="Aprilia">Aprilia</option>
        </select>
      </div>

      {/* 🏍️ Məhsullar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 25,
        }}
      >
        {filtered.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#fff",
              borderRadius: 12,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={p.img}
              alt={p.title}
              style={{ width: "100%", height: 180, objectFit: "cover" }}
            />

            <div style={{ padding: 15, flexGrow: 1 }}>
              <h3>{p.title}</h3>
              <p style={{ fontWeight: "bold", color: "#ff6600" }}>
                {p.price} AZN / gün
              </p>

              {/* 💬 Mesaj yaz */}
              <button
                onClick={() => navigate("/chat")}
                style={{
                  marginTop: 10,
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "none",
                  background: "#0ea5e9",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Mesaj yaz
              </button>

              {/* ❤️ Favori */}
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
                <Heart size={30} fill={isFavorite(p.id) ? "white" : "transparent"} />
                {isFavorite(p.id) ? "Favoridən Sil" : "Favorilərə əlavə et"}
              </button>

              {/* 🔵 İcarəyə götür */}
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
                İcarəyə götür
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rent;
