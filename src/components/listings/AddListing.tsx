import React, { useState } from "react";
import { db, auth, storage } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

import "../../assets/scss/components/_AddListing.scss";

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
        category === "sales" ? "/satis" : category === "rent" ? "/rent" : "/accessories"
      );
    } catch (err) {
      console.log(err);
      alert("Xəta baş verdi!");
    }

    setLoading(false);
  };

  return (
    <div className="addlisting-page">
      <div className="addlisting-card">
        <h2 className="addlisting-title">Yeni Elan Əlavə Et</h2>

        <select
          className="addlisting-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Kateqoriya seç</option>
          <option value="sales">Satış</option>
          <option value="rent">İcarə</option>
          <option value="accessories">Aksesuar</option>
        </select>

        <input
          className="addlisting-input"
          placeholder="Motosiklet adı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="addlisting-input"
          placeholder="Qiymət"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          className="addlisting-input"
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          className="addlisting-input addlisting-file"
          type="file"
          accept="image/*"
          onChange={handleFile}
        />

        {preview && (
          <div className="addlisting-preview">
            <img className="addlisting-previewImg" src={preview} alt="preview" />
          </div>
        )}

        <textarea
          className="addlisting-input addlisting-textarea"
          placeholder="Açıqlama"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className={`addlisting-button ${loading ? "is-loading" : ""}`}
          onClick={handleAdd}
          disabled={loading}
        >
          {loading ? "Yüklənir..." : "Elanı paylaş"}
        </button>
      </div>
    </div>
  );
};

export default AddListing;
