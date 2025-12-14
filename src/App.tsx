import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./components/CartContext";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Rent from "./pages/Rent";
import Home from "./pages/Home";
import Sales from "./pages/Sales";
import Accessories from "./pages/Accessories";
import Header from "./components/Header";
import CartPage from "./components/CartPage";
import Chat from "./pages/Chat";
import Footer from "./components/Footer";
import { FavoritesProvider } from "./components/FavoritesContext";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import FavoritesPage from "./pages/FavoritesPage";
import AddListing from "./pages/AddListing";


const ProtectedRoute = ({ user, children }: any) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App: React.FC = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  const handleCartClick = () => {
    setCartOpen(!cartOpen);
  };

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  return (
    <CartProvider>
      <FavoritesProvider>
      <Header onCartClick={handleCartClick} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/rent"
          element={
            <ProtectedRoute user={user}>
              <Rent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/satis"
          element={
            <ProtectedRoute user={user}>
              <Sales />
            </ProtectedRoute>
          }
        />

        <Route
          path="/accessories"
          element={
            <ProtectedRoute user={user}>
              <Accessories />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute user={user}>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute user={user}>
              <Chat />
            </ProtectedRoute>
          }
        />
 <Route
  path="/add-listing"
  element={
    <ProtectedRoute user={user}>
      <AddListing />
    </ProtectedRoute>
  }
/>  
        
        <Route
          path="/favorites"
          element={
            <ProtectedRoute user={user}>
              <FavoritesPage/>
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
      </FavoritesProvider>
    </CartProvider>
  );
};

export default App;
