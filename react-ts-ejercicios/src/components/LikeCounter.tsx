import React, { useState } from "react";

export const LikeCounter: React.FC = () => {
  const [likes, setLikes] = useState(0);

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
      <p>❤️ {likes} Likes</p>
      <button
        onClick={() => setLikes(likes + 1)}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "30px", 
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Dar Like
      </button>
    </div>
  );
};
