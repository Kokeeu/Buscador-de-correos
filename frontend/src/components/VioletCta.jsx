export default function VioletCta({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium text-pure-white transition-colors hover:brightness-110 ${className}`}
      style={{ background: '#663af3' }}
      {...props}
    >
      {children}
    </button>
  )
}
