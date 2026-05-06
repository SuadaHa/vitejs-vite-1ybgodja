import { useState } from 'react';

export default function Dashboard() {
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
