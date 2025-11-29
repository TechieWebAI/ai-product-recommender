import React from "react";

export default function ProductList({ products }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Recommended Products</h2>
      {products.length === 0 ? (
        <p>No recommendations yet.</p>
      ) : (
        products.map((p) => (
          <div key={p.id} style={{
            border: "1px solid gray",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px"
          }}>
            <h3>{p.name}</h3>
            <p>Price: ${p.price}</p>
            <p>Category: {p.category}</p>
          </div>
        ))
      )}
    </div>
  );
}
