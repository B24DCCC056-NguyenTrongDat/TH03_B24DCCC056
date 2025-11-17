import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import Filter from "./FilterBar";
import Pagination from "./Pagination";

export default function ProductList() {
  const { state } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [page, setPage] = useState(1);

  const filtered = state.products.filter((p) => {
    if (!p.ten.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "Tất cả" && p.danhMuc !== category) return false;
    if (minPrice !== "" && p.gia < minPrice) return false;
    if (maxPrice !== "" && p.gia > maxPrice) return false;
    return true;
  });

  const PAGE_SIZE = 6;
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const start = (page - 1) * PAGE_SIZE;
  const items = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />

      <Filter
        category={category}
        onCategory={setCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMin={setMinPrice}
        onMax={setMaxPrice}
      />

      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}

      <Pagination page={page} total={totalPages} onPage={setPage} />
    </div>
  );
}
