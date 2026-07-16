import { useLanguage } from '../i18n/useLanguage.jsx'

export default function LanguageSwitcher({ className = '' }) {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-pure-white transition-colors ${className}`}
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
      aria-label="Switch language"
    >
      <span className={language === 'es' ? 'text-frost-glow' : 'text-fog-veil'}>ES</span>
      <span className="text-fog-veil">/</span>
      <span className={language === 'en' ? 'text-frost-glow' : 'text-fog-veil'}>EN</span>
    </button>
  )
}
