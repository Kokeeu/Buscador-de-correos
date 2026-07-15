export default function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl p-6 md:p-8 ${className}`}
      style={{
        background: 'rgba(186, 214, 247, 0.03)',
        boxShadow: 'inset 0 1px 1px rgba(199, 211, 234, 0.12), inset 0 24px 48px rgba(199, 211, 234, 0.05), 0 24px 32px rgba(6, 6, 14, 0.7)',
      }}
    >
      {children}
    </div>
  )
}
