export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        d="M3 7h26M3 16h26M3 25h26"
        stroke="#8b949e"
        strokeWidth="2.500"
        strokeLinecap="round"
      />
      <circle cx="22" cy="7" r="5" fill="#f26b1d" />
      <circle cx="10" cy="16" r="5" fill="#f26b1d" />
      <circle cx="17" cy="25" r="5" fill="#fff" />
    </svg>
  )
}
