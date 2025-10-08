import React, { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  description: string;
};

export const PostFeed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    setTimeout(() => {
      setPosts([
        { id: 1, title: "Primer post", description: "Este es el primer post de ejemplo." },
        { id: 2, title: "Segundo post", description: "Otro post interesante cargado desde el servidor." },
        { id: 3, title: "Tercer post", description: "Un tercer post con algo más de detalle." },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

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
      <h3>Feed</h3>

      {loading ? (
        <p>Cargando posts...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                border: "2px solid lightgrey",
                padding: "1rem",
              }}
            >
              <h4>{post.title}</h4>
              <p>{post.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
