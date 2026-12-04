interface LotusIconProps {
  className?: string;
}

export function LotusIcon({ className = 'w-6 h-6' }: LotusIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center Petal */}
      <path
        d="M32 13C32 13 39.5 23 39.5 34C39.5 40.5 36 45 32 47C28 45 24.5 40.5 24.5 34C24.5 23 32 13 32 13Z"
        fill="#D97724"
      />
      {/* Inner Left Petal */}
      <path
        d="M29 46C22 44 16.5 38.5 15.5 31C15 27 16.2 22.5 18 20C22.2 24.2 26.5 32 29 46Z"
        fill="#E28D3B"
        fillOpacity="0.9"
      />
      {/* Inner Right Petal */}
      <path
        d="M35 46C42 44 47.5 38.5 48.5 31C49 27 47.8 22.5 46 20C41.8 24.2 37.5 32 35 46Z"
        fill="#E28D3B"
        fillOpacity="0.9"
      />
      {/* Outer Left Petal */}
      <path
        d="M26.5 47C17.5 46.2 10.5 40.5 8.5 32.5C13 31.8 19.2 35 26.5 47Z"
        fill="#C8A253"
        fillOpacity="0.85"
      />
      {/* Outer Right Petal */}
      <path
        d="M37.5 47C46.5 46.2 53.5 40.5 55.5 32.5C51 31.8 44.8 35 37.5 47Z"
        fill="#C8A253"
        fillOpacity="0.85"
      />
      {/* Base Arc */}
      <path
        d="M19 50.5C24 53 40 53 45 50.5"
        stroke="#8A6329"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Bindu */}
      <circle cx="32" cy="8.5" r="2.2" fill="#C8A253" />
    </svg>
  );
}
