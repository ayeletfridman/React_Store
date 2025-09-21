import { useEffect, useState } from "react";
import { getProducts } from "../services/productsService";

export default function StoreItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getProducts().then((data) => setItems(data));
  }, []);

  return null;
}
