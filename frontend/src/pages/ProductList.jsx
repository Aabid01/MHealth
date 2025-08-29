import React from "react";

const products = [
  { id: 1, name: "Product A", price: "$20", description: "High-quality product A" },
  { id: 2, name: "Product B", price: "$35", description: "Durable and reliable" },
  { id: 3, name: "Product C", price: "$50", description: "Top-rated performance" },
  { id: 4, name: "Product D", price: "$75", description: "Premium build quality" },
];

export default function ProductList() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Our Products</h1>
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p style={{ fontWeight: "bold" }}>{product.price}</p>
            <button style={styles.button}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.2s ease-in-out",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
