# AI Product Recommendation System
 
This is my **AI Product Recommendation System** built with **React**.  
You can type what you want (like "I want a phone under $500") and the AI will suggest products from the list.

---

## **How to Use**

1. Install dependencies:

npm install

2. Create a `.env` file in the project root:

VITE_OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY_HERE

> This key is from **OpenRouter** (free AI API).  
> Do **not share** your real API key.

3. Run the project:

npm run dev

4. Open the browser at `http://localhost:5173/`  
5. Type your preference in the box and click **Get Recommendations**  

---

## **Project Structure**

src/
 ├── components/ProductList.jsx   ← shows recommended products
 ├── api/recommend.js            ← calls AI API
 ├── products.js                 ← sample product data
 ├── App.jsx                     ← main app
 └── main.jsx                    ← renders the app
.gitignore
package.json
README.md
.env.example

---

## **Sample Inputs**

- "I want a phone under $500"  
- "Show me laptops below $700"  
- "I need a headphone for music"  
- "Give me any Apple products"  

---

## **Tech Used**

- React 18 + Vite  
- OpenRouter API (GPT-3.5)  
- Axios  

---

## **Notes**

- The AI recommends products based on your input.  
- `.env` is ignored in `.gitignore` → your API key is safe.  
- Use `.env.example` to see where to put your key.  

1. Copy .env.example to a new file called .env
2. Paste your own OpenRouter API key in .env
3. Run the project:
   npm install
   npm run dev


Thanks for checking my project! 🎉
