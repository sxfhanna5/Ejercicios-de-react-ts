import React, { useState } from "react";

export const CategoryDropdown: React.FC = () => {
  const categories = ["Tecnología", "Ciencia", "Arte", "Deporte"];
  const [selected, setSelected] = useState(categories[0]);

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
      <h3>Selecciona una categoría</h3>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        style={{
          width: "100%",
          padding: "0.5rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          marginBottom: "1rem",
        }}
      >
        {categories.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <p>
        Categoría seleccionada: <strong>{selected}</strong>
      </p>
    </div>
  );
};
