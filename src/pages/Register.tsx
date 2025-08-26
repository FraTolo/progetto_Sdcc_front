import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/auth/register", {
        username,
        password,
      });

      setMessage("Registrazione avvenuta con successo! Ora puoi fare login.");
      setUsername("");
      setPassword("");
    } catch (err) {
      setMessage("Errore durante la registrazione. Riprova.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Registrazione</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Registrati</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
