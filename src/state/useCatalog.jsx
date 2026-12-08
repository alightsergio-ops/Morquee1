import { useState, useEffect } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getShows() {
      try {
        const shows = await loadCatalog();
        setProducts(shows);
      } catch (err) {
        setError(err.message);
      }
    }

    getShows();
  }, []);

  return { products, setProducts, error, setError };
}