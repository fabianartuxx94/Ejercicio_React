import React, { useState } from "react";
import "./Formulario.css";

function FormularioLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`🔑 Login:\nEmail: ${formData.email}\nContraseña: ${formData.password}`);
  };

  return (
    <div className="formulario-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Email:
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </label>
        <label>
          Contraseña:
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
        </label>
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default FormularioLogin;
