import { useState } from "react";
import { PAGE_SIZE } from "../content/pageSize";

export function usePaging(items) {
  const [page, setPage] = useState(1);
  const list = Array.isArray(items) ? items : [];

  const startIndex = (page - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const rows = list.slice(startIndex, endIndex);

  return {
    page,
    setPage,
    pageCount: Math.ceil(list.length / PAGE_SIZE),
    rows,
  };
}