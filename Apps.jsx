import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Modes from './pages/Modes';
import Fare from './pages/Fare';
import Compare from './pages/Compare';
import Planner from './pages/Planner';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modes" element={<Modes />} />
          <Route path="/fare" element={<Fare />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
