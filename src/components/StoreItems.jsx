import { useEffect, useState } from "react";
import { getProducts } from "../services/productsService";

export default function StoreItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = getProducts();
    setItems(data);
  }, []);

  console.log("StoreItems state:", items);

  return null;
}
