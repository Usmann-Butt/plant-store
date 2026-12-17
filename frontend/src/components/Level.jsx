const NUMBER = { Low: 1, Medium: 2, High: 3 };

export default function Level({ label, type, level }) {
  const filled = NUMBER[level];

  return (
    <div className="level">
      <span className="level-label">{label}</span>
      <span className={`dots ${type}`}>
        {[1, 2, 3].map((n) => (
          <i key={n} className={n <= filled ? 'on' : ''}></i>
        ))}
      </span>
      <span className="level-text">{level}</span>
    </div>
  );
}