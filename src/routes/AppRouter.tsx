import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Aggiungeremo la Home più avanti */}
      </Routes>
    </Router>
  );
}

export default AppRouter;
