interface ProgressCircleProps {
  percent: number;
  label?: string;
}

export function ProgressCircle({ percent, label = "You" }: ProgressCircleProps) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1" role="img" aria-label={`${label}: ${percent}% complete`}>
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="4" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#10b981"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 24 24)"
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
        <text x="24" y="28" textAnchor="middle" fontSize="10" fill="#0f172a">
          {label}
        </text>
      </svg>
      <span className="text-xs font-medium text-emerald-600">{percent}%</span>
    </div>
  );
}
