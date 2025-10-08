import React, { useState } from "react";

export const ThemeToggle: React.FC = () => {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark(!dark);

  return (
    <div
      style={{
        border: "3px solid grey",
        padding: "1rem",
        borderRadius: "30px",
        width: "100%",
        boxSizing: "border-box",
        textAlign: "center",
        backgroundColor: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
        transition: "all 0.3s ease",
      }}
    >
      <button
        onClick={toggleTheme}
        style={{
          backgroundColor: dark ? "#444" : "#ddd",
          color: dark ? "#fff" : "#000",
          border: "none",
          padding: "10px 20px",
          borderRadius: "20px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Cambiar a {dark ? "Claro ☀️" : "Oscuro 🌙"}
      </button>

    </div>
  );
};
