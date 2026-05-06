import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <h2>Mobility Hub</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/">Home</Link>
        <Link to="/modes">Modes</Link>
        <Link to="/fare">Fare</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/planner">Planner</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div>
      <h1>Urban Mobility Hub</h1>
      <p>Plan journeys, compare travel, and track sustainability.</p>
    </div>
  );
}

function Modes() {
  const modes = [
    { name: 'Bus', desc: 'Cheap but slower' },
    { name: 'Rail', desc: 'Fast but costly' },
    { name: 'Cycle', desc: 'Eco-friendly' },
    { name: 'Walk', desc: 'Free and healthy' },
  ];

  return (
    <div>
      <h2>Travel Modes</h2>
      {modes.map((m, i) => (
        <div
          key={i}
          style={{ border: '1px solid #ddd', margin: 5, padding: 5 }}
        >
          <h3>{m.name}</h3>
          <p>{m.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Fare() {
  const [distance, setDistance] = useState('');
  const [mode, setMode] = useState('bus');
  const [cost, setCost] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('fare') || '{}');
    if (saved.distance) {
      setDistance(saved.distance);
      setMode(saved.mode);
    }
  }, []);

  const calculate = () => {
    let rate = mode === 'bus' ? 0.5 : mode === 'rail' ? 1 : 0.1;
    const result = Number(distance) * rate;
    setCost(result);

    localStorage.setItem('fare', JSON.stringify({ distance, mode }));
  };

  return (
    <div>
      <h2>Fare Estimator</h2>

      <input
        type="number"
        placeholder="Distance (km)"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />

      <select onChange={(e) => setMode(e.target.value)} value={mode}>
        <option value="bus">Bus</option>
        <option value="rail">Rail</option>
        <option value="cycle">Cycle</option>
      </select>

      <button onClick={calculate}>Calculate</button>

      {cost > 0 && <p>Cost: £{cost.toFixed(2)}</p>}
    </div>
  );
}

function Compare() {
  const data: any = {
    bus: { cost: 5, time: 30 },
    rail: { cost: 10, time: 15 },
    cycle: { cost: 1, time: 25 },
  };

  const [m1, setM1] = useState('bus');
  const [m2, setM2] = useState('rail');

  return (
    <div>
      <h2>Compare Modes</h2>

      <select onChange={(e) => setM1(e.target.value)} value={m1}>
        <option value="bus">Bus</option>
        <option value="rail">Rail</option>
        <option value="cycle">Cycle</option>
      </select>

      <select onChange={(e) => setM2(e.target.value)} value={m2}>
        <option value="bus">Bus</option>
        <option value="rail">Rail</option>
        <option value="cycle">Cycle</option>
      </select>

      <div>
        <p>
          {m1}: £{data[m1].cost}, {data[m1].time} mins
        </p>
        <p>
          {m2}: £{data[m2].cost}, {data[m2].time} mins
        </p>
      </div>
    </div>
  );
}

function Planner() {
  const routes = [
    { from: 'A', to: 'B', mode: 'Bus', time: 20 },
    { from: 'A', to: 'C', mode: 'Rail', time: 15 },
  ];

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [result, setResult] = useState<any>(null);

  const search = () => {
    const found = routes.find((r) => r.from === from && r.to === to);
    setResult(found || 'No route found');
  };

  return (
    <div>
      <h2>Journey Planner</h2>

      <input placeholder="From" onChange={(e) => setFrom(e.target.value)} />
      <input placeholder="To" onChange={(e) => setTo(e.target.value)} />

      <button onClick={search}>Search</button>

      {typeof result === 'object' && result && (
        <p>
          {result.mode} - {result.time} mins
        </p>
      )}

      {result === 'No route found' && <p>No route found</p>}
    </div>
  );
}

function Dashboard() {
  const [fav, setFav] = useState('');

  const save = () => {
    localStorage.setItem('fav', fav);
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="Favourite journey"
        onChange={(e) => setFav(e.target.value)}
      />

      <button onClick={save}>Save</button>

      <p>Saved: {localStorage.getItem('fav')}</p>

      <h3>Sustainability</h3>
      <p>Cycle & Walk reduce carbon footprint.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ padding: 20 }}>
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
