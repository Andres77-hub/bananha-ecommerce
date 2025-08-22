import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "./App";

const products = [
  { id: 1, name: "Escoba", price: 25, description: "Escoba multiusos", image: "https://images.unsplash.com/photo-1519864600265-abb882f3d0ff?auto=format&fit=crop&w=300&q=80" },
  { id: 2, name: "Trapeador", price: 30, description: "Trapeador absorbente", image: "https://images.unsplash.com/photo-1519864600265-abb882f3d0ff?auto=format&fit=crop&w=300&q=80" },
  { id: 3, name: "Jabón líquido", price: 15, description: "Jabón para ropa", image: "https://images.unsplash.com/photo-1519864600265-abb882f3d0ff?auto=format&fit=crop&w=300&q=80" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);
  const { cart, setCart } = useContext(CartContext);

  if (!product) return <div>Producto no encontrado</div>;

  const addToCart = () => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <Link to="/">← Volver</Link>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} style={{ width: 200 }} />
      <p>{product.description}</p>
      <p><b>${product.price}</b></p>
      <button onClick={addToCart}>Agregar al carrito</button>
    </div>
  );
}