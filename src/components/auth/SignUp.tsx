import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

import "../../assets/scss/components/auth/_signup.scss";

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [message, setMessage] = useState<string | null>(null);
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
      if (String(err?.message).includes("email-already-in-use")) {
        setMessage("❌ Bu email artıq istifadə olunur!");
      } else {
        setMessage("❌ Qeydiyyat zamanı xəta baş verdi.");
      }
    }

    setLoading(false);
  };

  const isSuccess = message?.startsWith("✔");

  return (
    <div className="signup-page">
      <motion.div
        className="signup-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="signup-title">Qeydiyyatdan keç</h2>

        {message && (
          <div className={`signup-message ${isSuccess ? "is-success" : "is-error"}`}>
            {message}
          </div>
        )}

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            className="signup-input"
            type="text"
            name="name"
            placeholder="Ad Soyad"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            className="signup-input"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            className="signup-input"
            type="tel"
            name="phone"
            placeholder="Telefon"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            className="signup-input"
            type="password"
            name="password"
            placeholder="Şifrə"
            value={formData.password}
            onChange={handleChange}
          />

          <motion.button
            className={`signup-button ${loading ? "is-loading" : ""}`}
            whileHover={{ scale: 1.03 }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Yaradılır..." : "Qeydiyyat"}
          </motion.button>
        </form>

        <p className="signup-bottomText">
          Artıq hesabın var?{" "}
          <Link className="signup-link" to="/login">
            Daxil ol
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
