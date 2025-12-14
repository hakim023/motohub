import React, { useState } from "react";
import { motion } from "framer-motion";
import { products } from "../components/Product";

import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
 
  const [filters, setFilters] = useState({
    model: "",
    price: "",
    engine: "",
    mileage: "",
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredProducts = products.filter((p) => {
    const matchModel = filters.model ? p.title.toLowerCase().includes(filters.model.toLowerCase()) : true;
    const matchPrice = filters.price ? p.price <= Number(filters.price) : true;
    return matchModel && matchPrice;
  });

  return (
    <div style={{ background: "#0f172a", color: "#fff", minHeight: "100vh" }}>
      
      {/* ================= HERO ================= */}
      <section
        style={{
          background: "url('https://img.freepik.com/premium-photo/rear-modern-sports-motorcycle-is-black-there-is-smoke-background-3d-illustration_717906-117620.jpg?semt=ais_hybrid&w=740&q=80') center/cover",
          height: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
          color: "white",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }}></div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ zIndex: 1, maxWidth: "800px" }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: 800 }}>
            Sürət, Güc və Etibar — Hamısı MotoWorld-da
          </h1>

          <p style={{ marginTop: "20px", fontSize: "1.2rem", opacity: 0.9 }}>
            Sənə uyğun motosikleti tap — istər icarə, istər satış üçün.  
            Hər motosiklet tam texniki baxışdan keçib və zəmanətlidir.
          </p>

          <Link
            to="/satis"
            style={{
              display: "inline-block",
              marginTop: "30px",
              padding: "14px 32px",
              fontSize: "1.2rem",
              background: "#d81d1dff",
              color: "white",
              borderRadius: "12px",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            Motosikletlərə bax
          </Link>
        </motion.div>
      </section>

      {/* ================= INFO BOXES ================= */}
      <section style={{ padding: "80px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "40px", fontWeight: 700 }}>
          Niyə bizi seçməlisən?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {[
            { title: "Texniki Zəmanət", text: "Bütün motosikletlər tam baxışdan keçib." },
            { title: "Ən Yaxşı Qiymətlər", text: "Bazarda ən münasib qiymət və icarə şərtləri." },
            { title: "Etibar və Təhlükəsizlik", text: "Hər müştəri üçün şəffaf müqavilə sistemi." },
            { title: "Sürətli Əlaqə", text: "7/24 dəstək və xidmət." },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 0 20px rgba(0,0,0,0.2)",
              }}
            >
              <h3 style={{ fontSize: "1.4rem", marginBottom: "10px" }}>{item.title}</h3>
              <p style={{ opacity: 0.8 }}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FILTER + PRODUCTS ================= */}
      <section style={{ padding: "60px 40px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px", fontWeight: 700 }}>
          Motosikletləri Filtrlə
        </h2>
    
        {/* FILTERS */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <input
            type="text"
            name="model"
            placeholder="Model"
            onChange={handleFilterChange}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              width: "200px",
            }}
          />

          <input
            type="number"
            name="price"
            placeholder="Max Qiymət"
            onChange={handleFilterChange}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              width: "200px",
            }}
          />
        </div>

        {/* PRODUCT LIST */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ scale: 1.02 }}
                style={{
                  background: "#1e293b",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                  paddingBottom: "20px",
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "15px" }}>
                  <h3>{p.title}</h3>
                  <p style={{ color: "#f97316", fontWeight: 700 }}>
                    {p.price} ₼
                  </p>

                  {/* ❤️ FAVORİ DÜYMƏSİ */}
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
            ))
          ) : (
            <p style={{ textAlign: "center", opacity: 0.8 }}>
              Heç bir motosiklet tapılmadı 😕
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
