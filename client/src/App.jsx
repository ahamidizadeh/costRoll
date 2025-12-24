import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get("/api/items");
      const msgResponse = await axios.get("/api");

      console.log("type of response ", msgResponse.data);
      setMessage(msgResponse.data);
      console.log("message from backend", message);
      setItems(response.data.items);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching items:", error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <div>
        <h1>MERN Stack with Vite</h1>
        <ul>
          {items
            ? items.map((item, index) => <li key={index}>{item}</li>)
            : "nothing found yet"}
        </ul>
      </div>
    </>
  );
}

export default App;
