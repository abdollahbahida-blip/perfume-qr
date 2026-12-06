import { useEffect, useState } from "react";

export function useCart(slug) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`pq_cart:${slug}`);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // storage unavailable
    }
  }, [slug]);

  useEffect(() => {
    try {
      window.localStorage.setItem(`pq_cart:${slug}`, JSON.stringify(items));
    } catch {
      // storage unavailable
    }
  }, [items, slug]);

  const add = (product) =>
    setItems((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          brand: product.brand || "",
          size: product.size || "",
          price: Number(product.price) || 0,
          image_url: product.image_url || "",
          qty: 1,
        },
      ];
    });

  const setQty = (id, qty) =>
    setItems((current) =>
      qty <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, qty } : item)),
    );

  const remove = (id) => setItems((current) => current.filter((item) => item.id !== id));

  const clear = () => setItems([]);

  const count = items.reduce((total, item) => total + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return { items, add, setQty, remove, clear, count, total };
}