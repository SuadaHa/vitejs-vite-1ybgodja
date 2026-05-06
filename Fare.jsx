import { useState, useEffect } from 'react';

export default function Fare() {
  const [distance, setDistance] = useState('');
  const [mode, setMode] = useState('bus');
  const [cost, setCost] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('fare'));
    if (saved) {
      setDistance(saved.distance);
      setMode(saved.mode);
    }
  }, []);

  const calculate = () => {
    let rate = mode === 'bus' ? 0.5 : mode === 'rail' ? 1 : 0.1;
    const result = distance * rate;
    setCost(result.toFixed(2));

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

      {cost > 0 && <p>Cost: £{cost}</p>}
    </div>
  );
}
