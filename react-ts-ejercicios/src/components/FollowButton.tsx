import React, { useState } from "react";

export const FollowButton: React.FC = () => {
  const [following, setFollowing] = useState(false);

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
      <h3>Usuario: @ejemplo</h3>
      <button
        onClick={() => setFollowing(!following)}
        style={{
          backgroundColor: following ? "#4CAF50" : "#007bff",
          color: "#fff",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {following ? "Siguiendo" : "Seguir"}
      </button>
    </div>
  );
};
