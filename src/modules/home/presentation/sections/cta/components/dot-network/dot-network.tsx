const DOTS = [
  [40, 60],
  [150, 130],
  [90, 250],
  [250, 50],
  [230, 270],
  [330, 170],
  [60, 170],
  [470, 150],
  [560, 60],
  [570, 270],
  [660, 130],
  [760, 220],
  [740, 50],
  [660, 290],
] as const;
// Pares de puntos unidos.
const LINKS = [
  [0, 1],
  [1, 6],
  [6, 2],
  [1, 3],
  [1, 5],
  [2, 4],
  [4, 5],
  [7, 8],
  [7, 9],
  [8, 10],
  [10, 11],
  [10, 12],
  [9, 13],
  [11, 13],
] as const;

/** Red de puntos decorativa; se dibuja una vez al verse (`data-motion="draw"`). */
export function DotNetwork() {
  return (
    <div
      aria-hidden
      data-motion="draw"
      className="pointer-events-none absolute inset-0 -z-10 opacity-30"
    >
      <svg
        viewBox="0 0 800 320"
        preserveAspectRatio="xMidYMid slice"
        className="stroke-panel-primary size-full"
      >
        {LINKS.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={DOTS[from][0]}
            y1={DOTS[from][1]}
            x2={DOTS[to][0]}
            y2={DOTS[to][1]}
            strokeWidth="1"
          />
        ))}
        {DOTS.map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="3"
            className="fill-panel-primary"
          />
        ))}
      </svg>
    </div>
  );
}
