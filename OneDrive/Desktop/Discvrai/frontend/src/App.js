import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function ProductCard({ product }) {
  return (
    <li>
      <strong>{product.name}</strong> - ${product.price}
    </li>
  );
}

function AskBox({ query, setQuery, onAsk }) {
  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Ask about products..."
      />
      <button onClick={onAsk}>Ask</button>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`${API_URL}/api/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAsk = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/ask`, { query });
      setResults(res.data);
    } catch (err) {
      setResults({ error: "Error calling AI service" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Discovery</h1>
      <AskBox query={query} setQuery={setQuery} onAsk={handleAsk} />

      {loading && <p>Loading...</p>}

      {results && !results.error && (
        <div>
          <h2>AI Summary</h2>
          <p>{results.summary}</p>
          <h2>Matching Products</h2>
          <ul>
            {results.productIds.map(id => {
              const product = products.find(p => p.id === id);
              return product ? <ProductCard key={id} product={product} /> : null;
            })}
          </ul>
        </div>
      )}

      {results?.error && <p style={{ color: "red" }}>{results.error}</p>}

      <h2>All Products</h2>
      <ul>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </ul>
    </div>
  );
}

export default App;