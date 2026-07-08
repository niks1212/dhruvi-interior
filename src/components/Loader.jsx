export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]" role="status" aria-label="Loading">
      <div className="w-12 h-12 border-4 border-secondary border-t-primary rounded-full animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}
