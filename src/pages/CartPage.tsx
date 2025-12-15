import React, { useState } from "react";
import { useCart } from "../components/CartContext";

const CartPage: React.FC = () => {
  const { items, updateQty, removeItem, clearCart, totalPrice } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);
 
  if (!items.length) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Səbət boşdur</h2>
        <p>Məhsul əlavə etmək üçün siyahıya bax.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, position: "relative" }}>
      <h2>Sənin Səbətin</h2>

      {items.map((it) => (
        <div
          key={it.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#fff",
            padding: 12,
            borderRadius: 8,
            marginBottom: 10,
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={it.img} alt={it.title} style={{ width: 100, borderRadius: 6 }} />
            <div>
              <h3 style={{ margin: 0 }}>{it.title}</h3>
              <p style={{ margin: 0, fontWeight: 700 }}>{it.price} ₼</p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
            <span>{it.qty}</span>
            <button onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
          </div>

          <div style={{ textAlign: "right" }}>
            <strong>{(it.price * it.qty).toFixed(2)} ₼</strong>
            <button
              onClick={() => removeItem(it.id)}
              style={{
                display: "block",
                marginTop: 6,
                background: "none",
                border: "none",
                color: "#ff3b30",
                cursor: "pointer",
              }}
            >
              Sil
            </button>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={() => setShowConfirm(true)}
          style={{
            background: "transparent",
            border: "1px solid #ddd",
            padding: "8px 12px",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Səbəti boşalt
        </button>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 900 }}>
            Cəmi: {totalPrice.toFixed(2)} ₼
          </div>
          <button
            style={{
              marginTop: 8,
              padding: "10px 16px",
              borderRadius: 8,
              background: "#1e90ff",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Checkout
          </button>
        </div>
      </div>

      {/* 🔹 Modal (popup təsdiqi) */}
      {showConfirm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 24,
              borderRadius: 12,
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              textAlign: "center",
              minWidth: 280,
            }}
          >
            <h3>Bütün səbəti silmək istəyirsiniz?</h3>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 12 }}>
              <button
                onClick={() => {
                  clearCart();
                  setShowConfirm(false);
                }}
                style={{
                  background: "#ff3b30",
                  color: "#fff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Bəli
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                style={{
                  background: "#ddd",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Xeyr
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
