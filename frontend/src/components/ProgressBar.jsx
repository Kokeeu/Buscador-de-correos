import GlassCard from './GlassCard'
import { useLanguage } from '../i18n/useLanguage.jsx'

export default function ProgressBar({ estado, mensaje, total, procesados }) {
  const { t } = useLanguage()
  const porcentaje = total > 0 ? Math.round((procesados / total) * 100) : 0

  return (
    <GlassCard className="max-w-[1200px] mx-auto md:mx-12 lg:mx-auto">
      <div className="flex items-center justify-between mb-4">
        <span className="font-dotdigital text-[12px] uppercase tracking-[0.1em] text-moon-mist">
          {t(`status.${estado}`) || estado}
        </span>
        <span className="text-sm font-medium text-pure-white">
          {procesados} / {total}
        </span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(199, 211, 234, 0.08)' }}>
        <div
          className="h-full transition-all duration-300 rounded-full"
          style={{ width: `${porcentaje}%`, background: '#663af3' }}
        />
      </div>
      <p className="mt-4 text-base text-frost-glow">{mensaje}</p>
    </GlassCard>
  )
}
