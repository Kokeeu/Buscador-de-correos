export default function ToastContainer({ toasts, onClose }) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="rounded-2xl px-5 py-4 text-sm text-pure-white"
          style={{
            background: 'rgba(5, 6, 15, 0.97)',
            border: '1px solid rgba(186, 215, 247, 0.12)',
            boxShadow: 'inset 0 1px 1px rgba(216, 236, 248, 0.2), 0 16px 32px rgba(0, 0, 0, 0.3)',
          }}
        >
          <div className="flex items-center gap-4">
            <span className="text-frost-glow">{toast.message}</span>
            <button
              onClick={() => onClose(toast.id)}
              className="text-fog-veil hover:text-pure-white font-medium"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
