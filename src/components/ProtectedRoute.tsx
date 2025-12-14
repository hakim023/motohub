import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = React.useState<any>(undefined); 
  // undefined → loading deməkdir
  // null → user yoxdur deməkdir

  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((usr) => {
      setUser(usr || null);
    });

    return unsubscribe;
  }, []);

  // ⏳ 1️⃣ HƏLƏ USER YÜKLƏNİR
  if (user === undefined) {
    return (
      <p style={{ textAlign: "center", marginTop: 50, color: "white" }}>
        Yüklənir...
      </p>
    );
  }

  // ❌ 2️⃣ LOGIN YOXDUR → LOGINƏ AT
  if (user === null) {
    return <Navigate to="/login" replace />;
  }

  // ✅ 3️⃣ LOGIN VAR → SƏHİFƏYƏ GİR
  return children;
};

export default ProtectedRoute;
  