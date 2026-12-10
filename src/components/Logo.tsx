export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      role="img"
    >
      <circle cx="24" cy="24" r="22.4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="24" cy="16.6" r="5" fill="currentColor" />
      <path
        d="M8.5 27.4q3.9 -3 7.8 0t7.8 0t7.8 0t7.8 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.5 32.8q3.4 -2.6 6.8 0t6.8 0t6.8 0t6.8 0"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M13.5 37.8q2.7 -2 5.4 0t5.4 0t5.4 0t5.4 0"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

export default function Logo({
  className = "",
  markClassName = "h-9 w-9",
  tagline = true,
  taglineClassName = "",
  wordClassName = "text-lg",
}: {
  className?: string;
  markClassName?: string;
  tagline?: boolean;
  taglineClassName?: string;
  wordClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`shrink-0 ${markClassName}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display tracking-tight ${wordClassName}`}>The Sea Pride</span>
        {tagline && (
          <span
            className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.26em] opacity-60 ${taglineClassName}`}
          >
            Coastal kitchen · Ibadan
          </span>
        )}
      </span>
    </span>
  );
}
