
import React, { useState } from "react";
import { motion } from "framer-motion";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate, Link } from "react-router-dom";

import "../../assets/scss/components/auth/_login.scss"; 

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
    <div className="login-page">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="login-title">🔑 Giriş Et</h2>

        {successMessage && <p className="login-success">{successMessage}</p>}
        {errorMessage && <p className="login-error">{errorMessage}</p>}

        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-field">
            <label className="login-label">Email</label>
            <input
              className="login-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.com"
              required
            />
          </div>

          <div className="login-field">
            <label className="login-label">Şifrə</label>
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <motion.button
            className={`login-button ${loading ? "is-loading" : ""}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Giriş edilir..." : "Giriş Et"}
          </motion.button>
        </form>

        <p className="login-bottomText">
          Hesabın yoxdur?{" "}
          <Link className="login-link" to="/signup">
            Qeydiyyatdan keç
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
