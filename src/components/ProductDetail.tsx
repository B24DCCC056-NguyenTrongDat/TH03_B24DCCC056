import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const p = state.products.find((x) => x.id === Number(id));
  if (!p) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div>
      <h2>{p.ten}</h2>
      <p>Danh mục: {p.danhMuc}</p>
      <p>Giá: {p.gia}</p>
      <p>Số lượng: {p.soLuong}</p>
      <p>{p.moTa}</p>

      <button onClick={() => navigate(`/edit/${p.id}`)}>Sửa</button>

      <button
        onClick={() => {
          if (confirm("Xóa sản phẩm?")) {
            dispatch({ type: "DELETE", payload: p.id });
            navigate("/");
          }
        }}
      >
        Xóa
      </button>
    </div>
  );
}

