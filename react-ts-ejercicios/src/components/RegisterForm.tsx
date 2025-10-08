import React, { useState } from "react";

export const RegisterForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div
      style={{
        border: "3px solid grey",
        padding: "1rem",
        borderRadius: "30px",
        width: "100%",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h3>Registro</h3>

      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          marginBottom: "10px", 
          padding: "10px",
          borderRadius: "20px", 
          border: "1px solid #ccc",
          width: "80%",
          fontSize: "16px",
          outline: "none",
        }}
      />
      <br />

      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          marginBottom: "10px", 
          padding: "10px",
          borderRadius: "20px",
          border: "1px solid #ccc",
          width: "80%",
          fontSize: "16px",
          outline: "none",
        }}
      />

      <p>Nombre: {name}</p>
      <p>Email: {email}</p>
    </div>
  );
};
