import { useState } from 'react';

const routes = [
  { from: 'A', to: 'B', mode: 'Bus', time: 20 },
  { from: 'A', to: 'C', mode: 'Rail', time: 15 },
];

export default function Planner() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [result, setResult] = useState(null);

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

      {result && typeof result === 'object' && (
        <p>
          {result.mode} - {result.time} mins
        </p>
      )}

      {result === 'No route found' && <p>No route found</p>}
    </div>
  );
}
