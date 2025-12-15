import React, { useState, useEffect } from "react";
import { useCart } from "../components/CartContext";
import { useFavorites } from "../components/FavoritesContext";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

import "../assets/scss/pages/_rent.scss";

const rentProducts = [
  { id: 1, title: "Kawasaki ZX-6R", price: 80, img: "https://i.imgur.com/3qZrYrM.jpg" },
  { id: 2, title: "Honda CBR 600RR", price: 90, img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/..." },
  { id: 3, title: "Yamaha YZF-R6", price: 85, img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/..." },
];

const Rent: React.FC = () => {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const [listings, setListings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filterBrand, setFilterBrand] = useState("All");

  useEffect(() => {
    const fetchRentListings = async () => {
      const snap = await getDocs(collection(db, "rent_listings"));
      const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setListings(data);
    };

    fetchRentListings();
  }, []);

  const allRentProducts = [...rentProducts, ...listings];

  const filtered = allRentProducts.filter(
    (p) =>
      (filterBrand === "All" ||
        p.title.toLowerCase().includes(filterBrand.toLowerCase())) &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="rent-page">
      <h1 className="rent-title">Motosiklet İcarəsi</h1>

    
      <div className="rent-filters">
        <input
          className="rent-input"
          type="text"
          placeholder="Axtar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="rent-select"
          value={filterBrand}
          onChange={(e) => setFilterBrand(e.target.value)}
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

      
      <div className="rent-grid">
        {filtered.map((p) => (
          <div key={p.id} className="rent-card">
            <img src={p.img} alt={p.title} className="rent-img" />

            <div className="rent-body">
              <h3 className="rent-cardTitle">{p.title}</h3>
              <p className="rent-price">{p.price} AZN / gün</p>

             
              <button
                onClick={() => navigate("/chat")}
                className="rent-btn rent-btn--chat"
              >
                Mesaj yaz
              </button>

             
              <button
                onClick={() => toggleFavorite(p)}
                className={`rent-btn rent-btn--fav ${isFavorite(p.id) ? "is-fav" : ""}`}
              >
                <Heart
                  className="rent-heart"
                  size={30}
                  fill={isFavorite(p.id) ? "white" : "transparent"}
                />
                {isFavorite(p.id) ? "Favoridən Sil" : "Favorilərə əlavə et"}
              </button>

              <button
                onClick={() => addItem(p)}
                className="rent-btn rent-btn--rent"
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
