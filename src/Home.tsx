import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";

function Home() {
  const [clienti, setClienti] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    axios
      .get("http://localhost:8080/api/clienti", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setClienti(response.data);
        setMessage("Benvenuto! Lista clienti caricata.");
      })
      .catch(() => {
        setMessage("Errore: non sei autorizzato.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>Home</h2>
        <p>{message}</p>
        <ul>
          {clienti.map((c, index) => (
            <li key={index}>
              {c.nome} {c.cognome} - {c.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Home;
