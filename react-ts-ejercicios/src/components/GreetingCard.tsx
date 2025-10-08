import React from "react";

type GreetingCardProps = {
  name: string;
};

export const GreetingCard: React.FC<GreetingCardProps> = ({ name }) => {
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
      <h2>¡Hola, {name}!</h2>
      <p>Bienvenido a la aplicación.</p>
    </div>
  );
};
