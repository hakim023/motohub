  import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
  import type { Product } from "../components/Product";

  export interface CartItem extends Product {
    qty: number;
  }
interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;

  totalItems: number;
  totalPrice: number;
}


  const CartContext = createContext<CartContextType | undefined>(undefined);
  const STORAGE_KEY = "my_shop_cart_v1";

  export const useCart = (): CartContextType => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
    return ctx;
  };

  export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          const parsed: CartItem[] = JSON.parse(raw).map((item: any) => ({
            ...item,
            id: Number(item.id),
          }));
          setItems(parsed);
        } catch (e) {
          console.error("Cart parse error:", e);
        }
      }
    }, []);

    useEffect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const addItem = (product: Product, qty: number = 1) => {
      setItems((prev) => {
        const existing = prev.find((p) => p.id === product.id);
        if (existing) {
          return prev.map((p) =>
            p.id === product.id ? { ...p, qty: p.qty + qty } : p
          );
        }
        return [...prev, { ...product, qty }];
      });
    };

    const removeItem = (id: number) =>
      setItems((prev) => prev.filter((p) => p.id !== id));

    const updateQty = (id: number, qty: number) => {
      if (qty <= 0) return removeItem(id);
      setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
    };

    const clearCart = () => setItems([]);

    const totalPrice = items.reduce((sum, p) => sum + p.price * p.qty, 0);
    const totalItems = items.reduce((sum, p) => sum + p.qty, 0);

 
    return (
      <CartContext.Provider
      
    value={{
  items,
  addItem,
  removeItem,
  updateQty,
  clearCart,
  totalItems,
  totalPrice,

}}
      >
        {children}
      </CartContext.Provider>
    );
  };

  export default CartContext;


  