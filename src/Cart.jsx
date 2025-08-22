import React, { useContext } from "react";
import { CartContext } from "./App";

export default function Cart() {
  const { cart, setCart } = useContext(CartContext);
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const removeFromCart = (idx) => {
    setCart(cart.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <div>
          <ul>
            {cart.map((p, idx) => (
              <li key={idx}>
                <img src={p.image} alt={p.name} style={{ width: 60 }} />
                {p.name} - ${p.price.toLocaleString()}
                <button onClick={() => removeFromCart(idx)}>Eliminar</button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toLocaleString()}</h3>
          <a href="https://buy.stripe.com/test_7sI7vWfKk8gA5bKaEE" target="_blank" rel="noopener noreferrer">
            <button>Pagar ahora</button>
          </a>
          <p style={{fontSize: "0.9em"}}>Este botón simula el pago en línea. Integra tu clave de Stripe para pagos reales.</p>
        </div>
      )}
    </div>
  );
}