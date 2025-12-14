import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [message, setMessage] = useState<string | null>(null); // ⭐ mesaj
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setMessage("❌ Zəhmət olmasa bütün xanaları doldurun.");
      return;
    }

    setLoading(true);

    try {
      const res = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = res.user;

      await updateProfile(user, { displayName: formData.name });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        createdAt: Date.now(),
      });

      setMessage("✔ Qeydiyyat tamamlandı!");
      setTimeout(() => navigate("/login"), 1200);

    } catch (err: any) {
      if (err.message.includes("email-already-in-use")) {
        setMessage("❌ Bu email artıq istifadə olunur!");
      } else {
        setMessage("❌ Qeydiyyat zamanı xəta baş verdi.");
      }
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.card}
      >
        <h2 style={styles.title}>Qeydiyyatdan keç</h2>

        {message && (
          <div
            style={{
              padding: "10px 15px",
              background: message.startsWith("✔")
                ? "rgba(34,197,94,0.3)"
                : "rgba(239,68,68,0.3)",
              borderRadius: 8,
              marginBottom: 10,
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <input type="text" name="name" placeholder="Ad Soyad" value={formData.name} onChange={handleChange} style={styles.input} />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={styles.input} />
          <input type="tel" name="phone" placeholder="Telefon" value={formData.phone} onChange={handleChange} style={styles.input} />
          <input type="password" name="password" placeholder="Şifrə" value={formData.password} onChange={handleChange} style={styles.input} />

          <motion.button whileHover={{ scale: 1.03 }} disabled={loading} style={styles.button}>
            {loading ? "Yaradılır..." : "Qeydiyyat"}
          </motion.button>
        </form>

        <p style={{ marginTop: "10px" }}>
          Artıq hesabın var?{" "}
          <Link to="/login" style={{ color: "#2563eb" }}>
            Daxil ol
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

const styles: any = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    width: "400px",
    textAlign: "center",
    boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
  },

  title: {
    marginBottom: "20px",
    color: "#1e3a8a",
  },

  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  button: {
    background: "#1e3a8a",
    color: "white",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};

export default Signup;
