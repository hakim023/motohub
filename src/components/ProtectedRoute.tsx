import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = React.useState<any>(undefined); 
  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((usr) => {
      setUser(usr || null);
    });

    return unsubscribe;
  }, []);


  if (user === undefined) {
    return (
      <p style={{ textAlign: "center", marginTop: 50, color: "white" }}>
        Yüklənir...
      </p>
    );
  }
  if (user === null) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
  