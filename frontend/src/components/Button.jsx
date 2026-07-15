export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center font-medium transition-colors duration-200'
  const styles = {
    primary: 'bg-electric-lime text-off-black-ink rounded-[28px] px-6 py-4 text-base hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed',
    ghost: 'bg-transparent text-off-black-ink rounded-full px-4 py-2 text-sm hover:bg-off-white-canvas',
  }
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
