const windows = [72, 100, 128]

/** A brass hanging lantern with arched, star-cut windows. Its glass and glow are lit from CSS. */
export function Lantern({ className = '' }: { className?: string }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 200 420" aria-hidden="true">
      <path className="lantern-chain" d="M100 0v58" />
      <circle className="lantern-line" cx="100" cy="66" r="8" />
      <path className="lantern-metal" d="M96 74h8l3 10H93z" />
      <path className="lantern-metal" d="M60 134c4-28 22-46 40-50 18 4 36 22 40 50z" />
      <path className="lantern-cut" d="M78 128c3-14 12-24 22-28 10 4 19 14 22 28z" />
      <path className="lantern-metal" d="M50 134h100v12H50z" />
      <path className="lantern-metal" d="M56 146h88l6 148H50z" />
      {windows.map((x) => (
        <g key={x}>
          <path className="lantern-glass" d={`M${x - 10} 284V188c0-14 4-22 10-30 6 8 10 16 10 30v96z`} />
          <path className="lantern-star" d={`M${x - 6} 221h12v12h-12zM${x} 218.5l8.5 8.5-8.5 8.5-8.5-8.5z`} />
          <path className="lantern-bar" d={`M${x} 246v38M${x - 10} 262h20`} />
        </g>
      ))}
      <path className="lantern-metal" d="M44 294h112l-14 22H58z" />
      <path className="lantern-metal" d="M76 316h48l-8 12H84z" />
      <path className="lantern-metal" d="M94 328h12l-6 26z" />
    </svg>
  )
}
