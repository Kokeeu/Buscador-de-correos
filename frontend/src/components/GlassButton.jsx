export default function GlassButton({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-pure-white transition-colors ${className}`}
      style={{
        background: 'rgba(186, 214, 247, 0.06)',
        border: '1px solid rgba(186, 215, 247, 0.12)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(186, 214, 247, 0.12)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(186, 214, 247, 0.06)'
      }}
      {...props}
    >
      {children}
    </button>
  )
}
