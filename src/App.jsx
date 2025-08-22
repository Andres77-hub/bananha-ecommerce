import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Products from "./Products";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";
import Contact from "./contact";
import logo from "./assets/logo-transparente.png"; // <--- Importa tu logo

export const CartContext = React.createContext();

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <header
        style={{
          padding: "1rem",
          background: "#ffe66d",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <h1 style={{ margin: 0 }}>Bananha - Productos para el hogar</h1>
        <img
          src={logo}
          alt="Logo Bananha"
          style={{ height: "60px", objectFit: "contain" }}
        />
      </header>
      <nav style={{ padding: "0.5rem", background: "#fffbe6" }}>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/cart">Carrito</Link> |{" "}
        <Link to="/contact">Contacto</Link>
      </nav>
      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </CartContext.Provider>
  );
}