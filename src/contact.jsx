import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    lastname: "",
    address: "",
    city: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    // Aquí debes configurar EmailJS con tus datos reales
    emailjs
      .send(
        "service_xxxxx", // Reemplaza con tu ID de servicio de EmailJS
        "template_xxxxx", // Reemplaza con tu ID de plantilla de EmailJS
        {
          to_email: "ing.anferilla@gmail.com",
          name: form.name,
          lastname: form.lastname,
          address: form.address,
          city: form.city,
          phone: form.phone,
          message: form.message,
        },
        "user_xxxxx" // Reemplaza con tu User ID de EmailJS
      )
      .then(() => setSent(true));
  };

  return (
    <div>
      <h2>Contacto</h2>
      {sent ? (
        <p>¡Gracias por contactarnos! Pronto te responderemos.</p>
      ) : (
        <form onSubmit={sendEmail}>
          <label>Nombre:<br /><input name="name" value={form.name} onChange={handleChange} required /></label><br />
          <label>Apellido:<br /><input name="lastname" value={form.lastname} onChange={handleChange} required /></label><br />
          <label>Dirección:<br /><input name="address" value={form.address} onChange={handleChange} required /></label><br />
          <label>Ciudad:<br /><input name="city" value={form.city} onChange={handleChange} required /></label><br />
          <label>Teléfono:<br /><input name="phone" value={form.phone} onChange={handleChange} required /></label><br />
          <label>Mensaje:<br /><textarea name="message" value={form.message} onChange={handleChange} required /></label><br />
          <button type="submit">Enviar</button>
        </form>
      )}
    </div>
  );
}