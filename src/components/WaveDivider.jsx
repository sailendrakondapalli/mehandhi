/**
 * Place this INSIDE a section, at the very end.
 * fill = the NEXT section's background color.
 * The section must have: position:relative, overflow:hidden
 * The wave appears at the bottom, filled with next section's color,
 * creating a seamless curved transition.
 */
export default function WaveDivider({ fill = '#fdf6e3', flip = false }) {
  return (
    <div
      className="absolute bottom-0 left-0 w-full overflow-hidden leading-none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: '80px' }}
      >
        <path
          d="M0,40 C320,80 640,0 960,40 C1120,60 1280,20 1440,40 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
