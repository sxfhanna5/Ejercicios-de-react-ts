import React from "react";

type Pet = {
  name: string;
  type: string;
};

const pets: Pet[] = [
  { name: "Firulais", type: "Perro" },
  { name: "Misu", type: "Gato" },
  { name: "Paco", type: "Loro" },
];

export const PetGrid: React.FC = () => {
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
      <h3>Mis Mascotas</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {pets.map((pet, index) => (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "1rem",
              borderRadius: "15px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{pet.name}</h3>
            <p>{pet.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
