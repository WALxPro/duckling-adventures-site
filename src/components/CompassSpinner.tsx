export function CompassSpinner({ size = 44 }: { size?: number }) {
  return (
    <svg
      className="compass-spin"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden
    >
      <circle cx="24" cy="24" r="22" fill="#F4C860" stroke="#4A2E1E" strokeWidth="2" />
      <circle cx="24" cy="24" r="18" fill="#FBF3E1" stroke="#C1592D" strokeWidth="1" />
      <polygon points="24,6 28,24 24,42 20,24" fill="#C1592D" />
      <polygon points="6,24 24,20 42,24 24,28" fill="#2D5A3D" />
      <circle cx="24" cy="24" r="3" fill="#4A2E1E" />
      <text x="24" y="12" textAnchor="middle" fontSize="6" fontFamily="serif" fontWeight="700" fill="#4A2E1E">N</text>
    </svg>
  );
}