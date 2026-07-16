import EyebrowLabel from './EyebrowLabel'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '../i18n/useLanguage.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative z-10 px-6 pt-24 pb-16 md:pt-32 md:pb-20">
      <div className="max-w-[1200px] mx-auto text-center">
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>
        <EyebrowLabel>{t('hero.eyebrow')}</EyebrowLabel>
        <h1 className="mt-8 font-aeonikpro text-[40px] md:text-[56px] lg:text-[72px] font-medium leading-[1.1] text-gradient">
          {t('hero.title')}
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-[18px] leading-[1.5] text-moon-mist">
          {t('hero.subtitle')}
        </p>
      </div>
    </section>
  )
}
