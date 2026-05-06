const modes = [
  { name: 'Bus', desc: 'Cheap but slower' },
  { name: 'Rail', desc: 'Fast but costly' },
  { name: 'Cycle', desc: 'Eco-friendly' },
  { name: 'Walk', desc: 'Free and healthy' },
];

export default function Modes() {
  return (
    <div>
      <h2>Travel Modes</h2>
      {modes.map((m, i) => (
        <div key={i} className="card">
          <h3>{m.name}</h3>
          <p>{m.desc}</p>
        </div>
      ))}
    </div>
  );
}
