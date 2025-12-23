  import React, { useState } from "react";
  import { motion } from "framer-motion";
  import { products } from "../components/Product";
  import { useCart } from "../components/CartContext";
  import { useFavorites } from "../components/FavoritesContext";
  import { Heart } from "lucide-react";
  import { Link } from "react-router-dom";

  import "../assets/scss/pages/_home.scss";

  const Home: React.FC = () => {
    const { addItem } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites();

    const [filters, setFilters] = useState({
      model: "",
      price: "",
      engine: "",
      mileage: "",
    });

    const handleFilterChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const filteredProducts = products.filter((p) => {
      const matchModel = filters.model
        ? p.title.toLowerCase().includes(filters.model.toLowerCase())
        : true;
      const matchPrice = filters.price ? p.price <= Number(filters.price) : true;
      return matchModel && matchPrice;
    });

    return (
      <div className="home-page">
        {/* ================= HERO ================= */}
        <section className="home-hero">
          <div className="home-heroOverlay" />

          <motion.div
            className="home-heroContent"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="home-heroTitle">
              Sürət, Güc və Etibar — Hamısı MotoWorld-da
            </h1>

            <p className="home-heroText">
              Sənə uyğun motosikleti tap — istər icarə, istər satış üçün. Hər
              motosiklet tam texniki baxışdan keçib və zəmanətlidir.
            </p>

            <Link to="/satis" className="home-heroCta">
              Motosikletlərə bax
            </Link>
          </motion.div>
        </section>

        {/* ================= INFO BOXES ================= */}
        <section className="home-info">
          <h2 className="home-sectionTitle">Niyə bizi seçməlisən?</h2>

          <div className="home-infoGrid">
            {[
              { title: "Texniki Zəmanət", text: "Bütün motosikletlər tam baxışdan keçib." },
              { title: "Ən Yaxşı Qiymətlər", text: "Bazarda ən münasib qiymət və icarə şərtləri." },
              { title: "Etibar və Təhlükəsizlik", text: "Hər müştəri üçün şəffaf müqavilə sistemi." },
              { title: "Sürətli Əlaqə", text: "7/24 dəstək və xidmət." },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05 }} className="home-infoCard">
                <h3 className="home-infoTitle">{item.title}</h3>
                <p className="home-infoText">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= FILTER + PRODUCTS ================= */}
        <section className="home-products">
          <h2 className="home-sectionTitle">Motosikletləri Filtrlə</h2>

          {/* FILTERS */}
          <div className="home-filters">
            <input
              className="home-filterInput"
              type="text"
              name="model"
              placeholder="Model"
              onChange={handleFilterChange}
            />

            <input
              className="home-filterInput"
              type="number"
              name="price"
              placeholder="Max Qiymət"
              onChange={handleFilterChange}
            />
          </div>

          {/* PRODUCT LIST */}
          <div className="home-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <motion.div key={p.id} whileHover={{ scale: 1.02 }} className="home-card">
                  <img src={p.img} alt={p.title} className="home-cardImg" />

                  <div className="home-cardBody">
                    <h3 className="home-cardTitle">{p.title}</h3>
                    <p className="home-price">{p.price} ₼</p>

                    <button
                      onClick={() => toggleFavorite(p)}
                      className={`home-btn home-btn--fav ${isFavorite(p.id) ? "is-fav" : ""}`}
                    >
                      <Heart className="home-heart" fill={isFavorite(p.id) ? "white" : "transparent"} />
                      {isFavorite(p.id) ? "Favoridən Sil" : "Favorilərə əlavə et"}
                    </button>

                    <button onClick={() => addItem(p)} className="home-btn home-btn--cart">
                      Səbətə əlavə et
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="home-empty">Heç bir motosiklet tapılmadı 😕</p>
            )}
          </div>
        </section>
      </div>
    );
  };

  export default Home;
