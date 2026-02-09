import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [fact, setFact] = useState("Loading a cat fact...");

  const getCatFact = async () => {
    try {
      const response = await fetch("https://catfact.ninja/fact");
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      setFact("Failed to load cat fact 😿");
    }
  };

  // Load a fact when page opens
  useEffect(() => {
    getCatFact();
  }, []);

  return (
    <div className="container">
      <h2>🐱 Random Cat Fact</h2>
      <p>{fact}</p>
      <button onClick={getCatFact}>Get New Fact</button>
    </div>
  );
}

export default App;
