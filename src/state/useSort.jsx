import { useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");
  const list = Array.isArray(items) ? items : [];

  const sorted = [...list].sort((a, b) => {
    if (key === "title") {
      return a.title.localeCompare(b.title);
    }

    if (key === "rating") {
      return (b.rating ?? 0) - (a.rating ?? 0);
    }

    return 0;
  });

  return { sorted, key, choose: setKey };
}