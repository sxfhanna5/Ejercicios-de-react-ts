import React, { useState } from "react";

export const CommentsSystem: React.FC = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  const addComment = () => {
    if (comment.trim()) {
      setComments([...comments, comment]);
      setComment("");
    }
  };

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
      <h3>Comentarios</h3>

      <input
        type="text"
        placeholder="Escribe un comentario..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{
          width: "70%",
          padding: "10px",
          borderRadius: "20px",
          border: "1px solid #ccc",
          marginRight: "10px",
          fontSize: "16px",
          outline: "none",
        }}
      />

      <button
        onClick={addComment}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "20px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Agregar
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
        {comments.map((c, i) => (
          <li
            key={i}
            style={{
              backgroundColor: "#f5f5f5",
              margin: "5px 0",
              padding: "8px 12px",
              borderRadius: "15px",
              textAlign: "left",
              width: "80%",
              marginInline: "auto",
            }}
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
};
