import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 20, background: "#f0f0f0", marginBottom: 20 }}>
      <NavLink to="/">Trang chủ</NavLink> |{" "}
      <NavLink to="/add">Thêm sản phẩm</NavLink>
    </nav>
  );
}

