import React from "react";
import { Product } from "../types/Product";
import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      dispatch({ type: "DELETE", payload: product.id });
    }
  };

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p><b>Danh mục:</b> {product.danhMuc}</p>
      <p><b>Giá:</b> {product.gia.toLocaleString()}đ</p>
      <p><b>Số lượng:</b> {product.soLuong}</p>

      <div className="action">
        <Link to={`/products/${product.id}`}>
          <button>Chi tiết</button>
        </Link>

        <button onClick={() => navigate(`/edit/${product.id}`)}>
          Sửa
        </button>

        <button onClick={handleDelete} style={{ background: "red" }}>
          Xóa
        </button>
      </div>
    </div>
  );
}

