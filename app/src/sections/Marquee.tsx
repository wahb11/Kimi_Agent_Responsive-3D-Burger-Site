const items = [
  'Fresh Bagels Daily',
  '100% Halal',
  'Cold-Pressed Juices',
  'Brooklyn Made',
  'Hand-Rolled',
  'Gourmet Sandwiches',
  'Since 2019',
];

export default function Marquee() {
  const track = [...items, ...items];

  return (
    <section className="marquee-section py-5 border-y border-dark/5 bg-white overflow-hidden" aria-hidden="true">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </section>
  );
}
