import React, { useState } from "react";
import { db, auth, storage } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

const AddListing: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAdd = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Giriş etməlisiniz!");

    if (!title || !price || !brand || !imageFile || !category) {
      return alert("Bütün xanaları doldurun!");
    }

    setLoading(true);

    try {
      const filePath = `listing_images/${Date.now()}_${imageFile.name}`;
      const storageRef = ref(storage, filePath);

      await uploadBytes(storageRef, imageFile);

      const imgURL = await getDownloadURL(storageRef);

      let collectionName = "";
      if (category === "sales") collectionName = "sales_listings";
      if (category === "rent") collectionName = "rent_listings";
      if (category === "accessories") collectionName = "accessory_listings";

      await addDoc(collection(db, collectionName), {
        title,
        price: Number(price),
        brand,
        img: imgURL,
        description,
        ownerId: user.uid,
        createdAt: serverTimestamp(),
        type: category,
      });

      alert("Elan uğurla əlavə edildi!");

      navigate(
        category === "sales"
          ? "/satis"
          : category === "rent"
          ? "/rent"
          : "/accessories"
      );
    } catch (err) {
      console.log(err);
      alert("Xəta baş verdi!");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        minHeight: "100vh",
        background: "#010d2aff",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,     // ⭐ Daha kiçik və səliqəli
          background: "white",
          padding: 24,
          borderRadius: 14,
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          Yeni Elan Əlavə Et
        </h2>

        <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
          <option value="">Kateqoriya seç</option>
          <option value="sales">Satış</option>
          <option value="rent">İcarə</option>
          <option value="accessories">Aksesuar</option>
        </select>

        <input
          placeholder="Motosiklet adı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Qiymət"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          style={inputStyle}
        />

        <input type="file" accept="image/*" onChange={handleFile} style={{ ...inputStyle, padding: 8 }} />

        {preview && (
          <div
            style={{
              width: "100%",
              height: 170,           // ⭐ Daha kiçik şəkil
              borderRadius: 10,
              overflow: "hidden",
              marginBottom: 15,
              border: "1px solid #e5e7eb",
            }}
          >
            <img
              src={preview}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        <textarea
          placeholder="Açıqlama"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ ...inputStyle, height: 90 }}
        />

        <button
          onClick={handleAdd}
          disabled={loading}
          style={{
            width: "100%",
            padding: 12,
            background: loading ? "#9ca3af" : "#2563eb",
            color: "white",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            fontSize: 16,
            fontWeight: 600,
            marginTop: 10,
          }}
        >
          {loading ? "Yüklənir..." : "Elanı paylaş"}
        </button>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  marginBottom: 12,
  borderRadius: 10,
  border: "1px solid #d1d5db",
  background: "#f9fafb",
  fontSize: 14,
  outline: "none",
};

export default AddListing;
