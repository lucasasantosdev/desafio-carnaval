/** Serpentinas e confetes estáticos atravessando o fundo em diagonal. */
export function Streamers() {
  const dots = [
    { x: 8, y: 14, c: '#ffd23f', r: 3 },
    { x: 88, y: 9, c: '#19c39c', r: 4 },
    { x: 72, y: 32, c: '#ff3e8a', r: 2.5 },
    { x: 14, y: 58, c: '#9b5de5', r: 3.5 },
    { x: 93, y: 66, c: '#ffd23f', r: 2.5 },
    { x: 40, y: 88, c: '#19c39c', r: 3 },
    { x: 60, y: 6, c: '#ff3e8a', r: 2 },
  ]
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-0 h-full w-full opacity-60"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path
        d="M-5 22 C 15 8, 25 38, 45 22 S 75 6, 105 26"
        fill="none"
        stroke="#ff3e8a"
        strokeWidth="0.7"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: 3 }}
      />
      <path
        d="M-5 78 C 20 94, 30 62, 55 80 S 85 96, 105 70"
        fill="none"
        stroke="#ffd23f"
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: 3 }}
        strokeLinecap="round"
      />
      <path
        d="M 70 -5 C 60 20, 95 30, 80 55 S 70 85, 98 105"
        fill="none"
        stroke="#19c39c"
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: 2 }}
        strokeDasharray="1 2.5"
        strokeLinecap="round"
      />
      {dots.map((d, i) => (
        <ellipse key={i} cx={d.x} cy={d.y} rx={d.r / 4} ry={d.r / 6} fill={d.c} />
      ))}
    </svg>
  )
}
