    import React from "react";
import { useCart } from "../components/CartContext";

interface Props {
  onClick?: () => void;
}

const CartIcon: React.FC<Props> = ({ onClick }) => {
  const {totalPrice} = useCart();
  const count = totalPrice;

  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        fontSize: 22,
      }}
    >
      🛒
      {count > 0 && (
        <span
          style={{
            position: "absolute",
            top: -6,
            right: -8,
            background: "#ff3b30",
            color: "#fff",
            borderRadius: "50%",
            width: 20,
            height: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default CartIcon;
