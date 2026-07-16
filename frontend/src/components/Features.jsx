import EyebrowLabel from './EyebrowLabel'
import { useLanguage } from '../i18n/useLanguage.jsx'

export default function Features() {
  const { t } = useLanguage()

  const features = [
    { icon: '🔍', label: t('features.search') },
    { icon: '🌐', label: t('features.scrape') },
    { icon: '📧', label: t('features.extract') },
    { icon: '📤', label: t('features.export') },
  ]

  return (
    <section className="relative z-10 px-6 md:px-12 py-16">
      <div className="max-w-[1200px] mx-auto">
        <EyebrowLabel>{t('features.eyebrow')}</EyebrowLabel>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl"
                style={{
                  background: 'rgba(186, 214, 247, 0.06)',
                  border: '1px solid rgba(186, 215, 247, 0.12)',
                }}
              >
                {f.icon}
              </div>
              <span className="text-sm font-medium text-frost-glow">{f.label}</span>
              {idx < features.length - 1 && (
                <div
                  className="hidden md:block w-12 h-px"
                  style={{ background: 'rgba(186, 215, 247, 0.12)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
