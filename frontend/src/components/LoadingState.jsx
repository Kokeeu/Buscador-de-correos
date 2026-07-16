import { useLanguage } from '../i18n/useLanguage.jsx'

export default function LoadingState({ message }) {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="w-8 h-8 border-2 border-ash border-t-electric-lime rounded-full animate-spin" />
      <p className="text-base text-graphite">{message || t('loadingState.message')}</p>
    </div>
  )
}
