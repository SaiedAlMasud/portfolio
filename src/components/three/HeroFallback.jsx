// Static stand-in for the live scene. Used before the 3D chunk loads and for
// reduced motion, no WebGL, low-power devices and load errors. Pure inline SVG
// (no three import), so it costs nothing and always paints with the page.
const DOTS = [
  [176, 268],
  [228, 470],
  [360, 196],
  [556, 232],
  [648, 402],
  [596, 566],
  [444, 640],
  [252, 606],
  [700, 306],
  [124, 390],
]

export default function HeroFallback() {
  return (
    <svg
      viewBox="0 0 800 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className="h-full w-full text-accent"
    >
      <g stroke="currentColor">
        <circle cx="400" cy="400" r="232" strokeOpacity="0.16" />
        <circle cx="400" cy="400" r="308" strokeOpacity="0.1" strokeDasharray="2 12" />
        <ellipse
          cx="400"
          cy="400"
          rx="330"
          ry="150"
          strokeOpacity="0.12"
          transform="rotate(-24 400 400)"
        />
        <ellipse
          cx="400"
          cy="400"
          rx="330"
          ry="150"
          strokeOpacity="0.12"
          transform="rotate(22 400 400)"
        />
      </g>

      <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M400 268 L524 340 L524 468 L400 540 L276 468 L276 340 Z"
          strokeOpacity="0.32"
        />
        <path
          d="M400 268 L400 404 L276 340 M400 404 L524 340 M400 404 L400 540"
          strokeOpacity="0.16"
        />
        <path
          d="M400 300 L488 352 L488 456 L400 508 L312 456 L312 352 Z"
          strokeOpacity="0.12"
          transform="rotate(18 400 404)"
        />
      </g>

      <g fill="currentColor">
        {DOTS.map(([x, y], index) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={index % 3 === 0 ? 2.6 : 1.8}
            fillOpacity={index % 3 === 0 ? 0.5 : 0.32}
          />
        ))}
      </g>
    </svg>
  )
}
