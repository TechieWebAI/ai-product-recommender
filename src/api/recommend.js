// src/api/recommend.js
import axios from "axios";
import products from "../products";

// Paste your OpenRouter API key here
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function getAIRecommendations(userInput) {
  try {
    const prompt = `
User Preference: ${userInput}
Available Products: ${JSON.stringify(products)}
Return only product IDs of recommended products in JSON array. Example: [1,3]
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Extract the AI's response text
    const text = response.data.choices[0].message.content;

    // Try to extract JSON array from AI response
    const match = text.match(/\[.*?\]/);
    if (match) {
      return JSON.parse(match[0]);
    } else {
      // fallback if AI doesn't return IDs
      return [products[Math.floor(Math.random() * products.length)].id];
    }
  } catch (err) {
    console.error("OpenRouter API error:", err);
    return [products[Math.floor(Math.random() * products.length)].id];
  }
}
