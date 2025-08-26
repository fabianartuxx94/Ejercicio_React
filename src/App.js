import React from "react";
import FormularioRegistro from "./componentes/FormularioRegistro";
import FormularioLogin from "./componentes/FormularioLogin";
import FormularioContacto from "./componentes/FormularioContacto";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Mi Proyecto React</h1>
      <FormularioRegistro />
      <FormularioLogin />
      <FormularioContacto />
    </div>
  );
}

export default App;
