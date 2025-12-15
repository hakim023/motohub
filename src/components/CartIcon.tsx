import React from "react";
import { useCart } from "../components/CartContext";

import "../assets/scss/components/_cartIcon.scss";

interface Props {
  onClick?: () => void;
}

const CartIcon: React.FC<Props> = ({ onClick }) => {
  const { totalPrice } = useCart();
  const count = totalPrice;

  return (
    <button className="cart-icon" onClick={onClick}>
      
      {count > 0 && <span className="cart-badge">{count}</span>}
    </button>
  );
};

export default CartIcon;
