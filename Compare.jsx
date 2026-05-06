import { useState } from 'react';

const data = {
  bus: { cost: 5, time: 30 },
  rail: { cost: 10, time: 15 },
  cycle: { cost: 1, time: 25 },
};

export default function Compare() {
  const [m1, setM1] = useState('bus');
  const [m2, setM2] = useState('rail');

  return (
    <div>
      <h2>Compare Modes</h2>

      <select onChange={(e) => setM1(e.target.value)}>
        <option value="bus">Bus</option>
        <option value="rail">Rail</option>
        <option value="cycle">Cycle</option>
      </select>

      <select onChange={(e) => setM2(e.target.value)}>
        <option value="bus">Bus</option>
        <option value="rail">Rail</option>
        <option value="cycle">Cycle</option>
      </select>

      <div className="card">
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
