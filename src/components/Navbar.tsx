import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={{ padding: "10px", backgroundColor: "#f5f5f5" }}>
      {token ? (
        <>
          <Link to="/">Home</Link> |{" "}
          <Link to="/add-client">Aggiungi Cliente</Link> |{" "}
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link> |{" "}
          <Link to="/register">Registrati</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;

