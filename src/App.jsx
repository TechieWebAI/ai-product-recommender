import React, { useState } from "react";
import products from "./products";
import ProductList from "./components/ProductList";
import { getAIRecommendations } from "./api/recommend";

export default function App() {
  const [input, setInput] = useState("");
  const [recommended, setRecommended] = useState([]);

  const handleRecommend = async () => {
    const ids = await getAIRecommendations(input, products);
    const filtered = products.filter((p) => ids.includes(p.id));
    setRecommended(filtered);
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>AI Product Recommendation System</h1>

      <textarea
        rows="3"
        placeholder="e.g., I want a phone under $500"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "100%", padding: "10px" }}
      />

      <button
        onClick={handleRecommend}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          borderRadius: "6px",
        }}
      >
        Get Recommendations
      </button>

      <ProductList products={recommended} />
    </div>
  );
}
