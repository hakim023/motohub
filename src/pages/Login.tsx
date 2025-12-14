import React, { useState } from "react";
import { motion } from "framer-motion";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await signInWithEmailAndPassword(auth, email, password);

      setSuccessMessage("✔ Giriş uğurla həyata keçirildi!");

      setTimeout(() => navigate("/"), 1500);

    } catch (error: any) {
      setErrorMessage("❌ Email və ya şifrə yanlışdır!");
      console.log(error.message);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #0f172a, #1e293b, #334155)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          borderRadius: 16,
          boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
          padding: "40px 50px",
          width: "100%",
          maxWidth: 420,
          color: "white",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 30,
            fontWeight: 700,
            fontSize: "1.8rem",
            letterSpacing: 1,
          }}
        >
          🔑 Giriş Et
        </h2>

        {successMessage && (
          <p
            style={{
              background: "rgba(16,185,129,0.3)",
              padding: "10px",
              borderRadius: 8,
              color: "#10b981",
              marginBottom: 10,
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            {successMessage}
          </p>
        )}

        {errorMessage && (
          <p
            style={{
              background: "rgba(239,68,68,0.3)",
              padding: "10px",
              borderRadius: 8,
              color: "#ef4444",
              marginBottom: 10,
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            {errorMessage}
          </p>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={{ fontSize: 14, opacity: 0.8 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.com"
              required
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 10,
                border: "none",
                outline: "none",
                marginTop: 4,
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 14, opacity: 0.8 }}>Şifrə</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 10,
                border: "none",
                outline: "none",
                marginTop: 4,
              }}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
              border: "none",
              padding: "12px 0",
              color: "white",
              fontSize: "1rem",
              borderRadius: 10,
              cursor: "pointer",
              fontWeight: 600,
              letterSpacing: 0.5,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Giriş edilir..." : "Giriş Et"}
          </motion.button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, opacity: 0.8 }}>
          Hesabın yoxdur?
          <a
            href="/signup"
            style={{
              color: "#60a5fa",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Qeydiyyatdan keç
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
