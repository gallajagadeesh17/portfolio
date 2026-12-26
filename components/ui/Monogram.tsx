export function Monogram({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 34" fill="none" className={className}>
      <path d="M25 5H14a9 9 0 0 0-9 9v6a9 9 0 0 0 9 9h11V18H15" stroke="currentColor" strokeWidth="4" />
      <path d="M35 5h16v16a8 8 0 0 1-8 8h-3a7 7 0 0 1-7-7" stroke="currentColor" strokeWidth="4" />
      <path d="m28 29 5-8" stroke="rgb(var(--accent-text))" strokeWidth="3" />
    </svg>
  );
}
