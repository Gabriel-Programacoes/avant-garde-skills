export function TactileGrain({ opacity = 0.045 }: { opacity?: number }) {
  return (
    <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" style={{ opacity }}>
      <filter id="ag-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#ag-grain)" />
    </svg>
  );
}
