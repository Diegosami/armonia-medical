export default function CrownIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 65"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#E2C06A" />
          <stop offset="50%"  stopColor="#C9A84C" />
          <stop offset="100%" stopColor="#9B7A2E" />
        </linearGradient>
      </defs>
      {/* Fill sutil */}
      <polygon
        points="50,3 37,29 8,10 18,57 82,57 92,10 63,29"
        fill="url(#goldGrad)"
        opacity="0.12"
      />
      {/* Contorno */}
      <polyline
        points="8,10 18,57 82,57 92,10 63,29 50,3 37,29 8,10"
        stroke="url(#goldGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Puntas de la corona */}
      <circle cx="50" cy="3"  r="3.5" fill="url(#goldGrad)" />
      <circle cx="8"  cy="10" r="3.5" fill="url(#goldGrad)" />
      <circle cx="92" cy="10" r="3.5" fill="url(#goldGrad)" />
    </svg>
  );
}
