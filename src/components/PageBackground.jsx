export function PageBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="page-dot-grid absolute inset-0" />
      <div className="ambient-glow ambient-glow-hero absolute rounded-full blur-[120px]" />
      <div className="ambient-glow ambient-glow-projects absolute rounded-full blur-[120px]" />
    </div>
  )
}