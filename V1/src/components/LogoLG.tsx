interface LogoLGProps {
  className?: string;
}

export function LogoLG({ className = "h-8 w-8" }: LogoLGProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Louis Georget monogram"
    >
      <rect width="48" height="48" rx="3" fill="#0F2544" />
      <rect
        x="3.75"
        y="3.75"
        width="40.5"
        height="40.5"
        rx="1.5"
        stroke="#F7F6F2"
        strokeOpacity="0.24"
        strokeWidth="0.75"
      />
      <text
        x="24"
        y="30.5"
        textAnchor="middle"
        fill="#F7F6F2"
        className="font-serif"
        fontSize="20"
        fontWeight="500"
        letterSpacing="-0.5"
      >
        LG
      </text>
    </svg>
  );
}
