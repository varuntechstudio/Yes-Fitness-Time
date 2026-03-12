const items = [
  'Strength Training', 'Muscle Building', 'Fat Loss', 'Cardio Fitness',
  'Personal Training', 'Functional Training', 'Transform Your Body',
  'International Equipment', 'Professional Trainers', 'Join Yes! Fitness Time',
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
