import EyebrowLabel from './EyebrowLabel'

export default function Hero() {
  return (
    <section className="relative z-10 px-6 pt-24 pb-16 md:pt-32 md:pb-20">
      <div className="max-w-[1200px] mx-auto text-center">
        <EyebrowLabel>Buscador de negocios</EyebrowLabel>
        <h1 className="mt-8 font-aeonikpro text-[40px] md:text-[56px] lg:text-[72px] font-medium leading-[1.1] text-gradient">
          Encuentra correos de negocios locales
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-[18px] leading-[1.5] text-moon-mist">
          Busca negocios con Google Places y extrae correos electronicos de sus sitios web con un solo clic.
        </p>
      </div>
    </section>
  )
}
