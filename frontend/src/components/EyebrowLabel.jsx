export default function EyebrowLabel({ children }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <div
        className="h-px w-16"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(186, 215, 247, 0.12), transparent)',
        }}
      />
      <span
        className="font-dotdigital text-[15px] uppercase tracking-[0.1em] text-moon-mist"
      >
        {children}
      </span>
      <div
        className="h-px w-16"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(186, 215, 247, 0.12), transparent)',
        }}
      />
    </div>
  )
}
