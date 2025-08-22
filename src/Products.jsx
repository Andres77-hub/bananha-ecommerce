import React from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./App";

const products = [
  {
    id: "1",
    name: "Cafetera eléctrica",
    description: "Prepara café delicioso en minutos.",
    price: 150000,
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: "2",
    name: "Juego de ollas",
    description: "Ollas de acero inoxidable para tu cocina.",
    price: 200000,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
  {
    id: "3",
    name: "Set de toallas",
    description: "Toallas suaves y absorbentes.",
    price: 50000,
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
  },
];

export default function Products() {
  return (
    <div>
      <h2>Productos</h2>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: 16, width: 230 }}>
            <img src={p.image} alt={p.name} style={{ width: 200, height: 140, objectFit: "cover" }} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <strong>${p.price.toLocaleString()}</strong>
            <br />
            <Link to={`/product/${p.id}`}>Ver más</Link>
          </div>
        ))}
      </div>
    </div>
  );
}