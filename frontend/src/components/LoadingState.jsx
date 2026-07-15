export default function LoadingState({ message = 'Buscando negocios...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="w-8 h-8 border-2 border-ash border-t-electric-lime rounded-full animate-spin" />
      <p className="text-base text-graphite">{message}</p>
    </div>
  )
}
