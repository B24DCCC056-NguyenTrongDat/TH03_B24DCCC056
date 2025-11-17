import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

/**
 * Nếu bạn dùng TypeScript, đổi `any` theo type thật của dispatch / product nếu có.
 * Mình giữ `any` ở vài chỗ để dễ tích hợp nhanh vào code của bạn.
 */

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts() as any; // nếu useProducts trả về kiểu khác, thay ở đây

  const editing = Boolean(id);
  const product = state?.products?.find((p: any) => p.id === Number(id));

  // Khai báo state có set cho danh mục (trước bạn chỉ có [danhMuc] không có set)
  const [ten, setTen] = useState<string>(product?.ten ?? "");
  const [danhMuc, setDanhMuc] = useState<string>(product?.danhMuc ?? "Điện tử");
  const [gia, setGia] = useState<number>(product?.gia ?? 0);
  const [soLuong, setSoLuong] = useState<number>(product?.soLuong ?? 0);
  const [moTa, setMoTa] = useState<string>(product?.moTa ?? "");

  // Nếu component mount rồi nhưng product chưa có (ví dụ state load async), sync khi product thay đổi
  useEffect(() => {
    if (product) {
      setTen(product.ten ?? "");
      setDanhMuc(product.danhMuc ?? "Điện tử");
      setGia(Number(product.gia ?? 0));
      setSoLuong(Number(product.soLuong ?? 0));
      setMoTa(product.moTa ?? "");
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (ten.trim().length < 3) {
      alert("Tên >= 3 ký tự");
      return;
    }
    if (!(Number.isFinite(gia) && gia > 0)) {
      alert("Giá phải > 0");
      return;
    }
    if (!(Number.isInteger(soLuong) && soLuong >= 0)) {
      alert("Số lượng phải là số nguyên >= 0");
      return;
    }
    if (!danhMuc || danhMuc.trim().length === 0) {
      alert("Vui lòng chọn danh mục");
      return;
    }

    const payload = {
      ten: ten.trim(),
      danhMuc: danhMuc.trim(),
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
    };

    if (editing) {
      dispatch({
        type: "UPDATE",
        payload: { id: Number(id), ...payload },
      });
    } else {
      // Tạo id an toàn hơn: max id + 1 (nếu có), fallback Date.now()
      const nextId =
        (Array.isArray(state?.products) && state.products.length > 0
          ? Math.max(...state.products.map((p: any) => Number(p.id))) + 1
          : Date.now()) || Date.now();

      dispatch({
        type: "ADD",
        payload: { id: nextId, ...payload },
      });
    }

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 600 }}>
      <h2>{editing ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm"}</h2>

      <label>
        Tên sản phẩm
        <input
          value={ten}
          onChange={(e) => setTen(e.target.value)}
          placeholder="Tên sản phẩm"
        />
      </label>

      <label>
        Danh mục
        <select value={danhMuc} onChange={(e) => setDanhMuc(e.target.value)}>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
      </label>

      <label>
        Giá (VND)
        <input
          type="number"
          value={gia}
          onChange={(e) => setGia(Number(e.target.value))}
          min={0}
        />
      </label>

      <label>
        Số lượng
        <input
          type="number"
          value={soLuong}
          onChange={(e) => setSoLuong(Number(e.target.value))}
          min={0}
        />
      </label>

      <label>
        Mô tả
        <textarea value={moTa} onChange={(e) => setMoTa(e.target.value)} />
      </label>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit">Lưu</button>
        <button type="button" onClick={() => navigate(-1)}>
          Huỷ
        </button>
      </div>
    </form>
  );
}
