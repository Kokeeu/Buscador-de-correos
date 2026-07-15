export default function Spotlight() {
  return (
    <div
      className="pointer-events-none fixed left-1/2 top-0 z-0 w-full -translate-x-1/2"
      style={{
        height: '60vh',
        background: 'conic-gradient(at 50% 0%, transparent 45%, rgba(124, 145, 182, 0.22) 49%, rgba(124, 145, 182, 0.32) 50%, rgba(124, 145, 182, 0.22) 51%, transparent 55%)',
        filter: 'blur(60px)',
      }}
    />
  )
}
