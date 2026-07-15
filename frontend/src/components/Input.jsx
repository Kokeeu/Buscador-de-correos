export default function Input({ label, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist">
          {label}
        </label>
      )}
      <input
        className="w-full rounded-md px-4 py-3 text-sm text-pure-white placeholder:text-fog-veil/60 focus:outline-none transition-colors"
        style={{
          background: 'rgba(199, 211, 234, 0.06)',
          border: '1px solid rgba(186, 215, 247, 0.12)',
        }}
        {...props}
      />
    </div>
  )
}
