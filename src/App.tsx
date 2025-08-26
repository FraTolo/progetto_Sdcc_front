import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './Home';
import RegisterClient from './pages/RegisterClient';
import Navbar from './components/Navbar';
function App() {
  const isAuthenticated = !!localStorage.getItem('token'); // controlla se c'è un token

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Rotte pubbliche */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rotte protette */}
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/add-client"
          element={isAuthenticated ? <RegisterClient /> : <Navigate to="/login" />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
