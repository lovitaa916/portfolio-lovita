export function DotMatrix({ style, className = '', rows = 3, cols = 6 }) {
  const total = rows * cols;
  return (
    <div
      className={`dot-matrix ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, 7px)`,
        ...style,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: total }).map((_, idx) => (
        <span key={idx} />
      ))}
    </div>
  );
}

export function DiamondCluster({ variant = 'navy' }) {
  return (
    <div className="diamond-row" aria-hidden="true">
      <span className="diamond-shape" />
      <span
        className={`diamond-shape ${
          variant === 'mixed' ? 'diamond-shape--pastel' : ''
        }`}
      />
      <span className="diamond-shape" />
    </div>
  );
}
