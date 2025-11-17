import React from "react";

interface PaginationProps {
  page: number;
  total: number;
  onPage: (page: number) => void;
}

export default function Pagination({
  page,
  total,
  onPage,
}: PaginationProps) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
      <button
        disabled={page === 1}
        onClick={() => onPage(Math.max(1, page - 1))}
      >
        Previous
      </button>

      {pages.map((p) => (
        <button
          key={p}
          style={{ fontWeight: p === page ? "bold" : "normal" }}
          onClick={() => onPage(p)}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === total}
        onClick={() => onPage(Math.min(total, page + 1))}
      >
        Next
      </button>
    </div>
  );
}
