import Image from 'next/image'

export default function KrachtAcht() {
  return (
    <section id="kracht-acht" className="relative overflow-hidden bg-olive-dark px-6 py-16 text-[#ecf0dc] md:px-16 md:py-24 lg:px-24">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-olive-dark" />
        <div className="absolute inset-0" style={{ mixBlendMode: 'overlay', opacity: 0.4 }}>
          <Image
            src="/images/DSCF3746.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: 'center center' }}
          />
        </div>
      </div>

      <div className="container relative z-20 mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div className="max-w-2xl">
            <p
              className="mb-4 text-sm uppercase tracking-[0.2em]"
              style={{ fontFamily: 'Mundial-DemiBold, Mundial, sans-serif', fontWeight: 600 }}
            >
              Samen groeien
            </p>
            <h2
              className="text-5xl md:text-6xl"
              style={{ fontFamily: 'Mundial-Regular, Mundial, sans-serif', fontWeight: 400 }}
            >
              Kracht Acht
            </h2>
            <p
              className="mt-5 text-2xl italic leading-relaxed md:text-3xl"
              style={{ fontFamily: 'Mundial-HairItalic, Mundial, sans-serif', fontWeight: 100 }}
            >
              8 vrouwen. 8 weken. Van hart tot hart.
            </p>
            <p className="mt-10 max-w-xl leading-relaxed md:text-lg">
              Wat vertelt je lichaam je als je er écht naar luistert? Tijdens <strong>Kracht Acht</strong>{' '}
              nodig ik je uit om samen met zeven andere vrouwen op ontdekking te gaan. Om meer te voelen en dichter bij jezelf te komen.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed md:text-lg">
              Via ademwerk, klank, stembevrijding, energiewerk, beweging, massage en meditatie verkennen we elke week een ander thema. We staan stil bij hoe ons lichaam omgaat met stress en emoties.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed md:text-lg">
              Er is ruimte om te ervaren en te delen wat je wil, in alle vertrouwen en op jouw tempo. Acht weken lang aandacht schenken aan jezelf, in verbinding met elkaar.
            </p>
          </div>

          <div className="self-center py-4 md:py-6 lg:pl-4">
            <h3
              className="text-xl uppercase tracking-widest"
              style={{ color: '#c9d88e', fontFamily: 'Mundial-DemiBold, Mundial, sans-serif', fontWeight: 600 }}
            >
              Wanneer?
            </h3>
            <dl className="mt-8 space-y-6">
              <div className="border-b border-[#ecf0dc]/30 pb-6">
                <dt className="text-sm uppercase tracking-wider text-[#c9d88e]">Eerste volgende reeks start op</dt>
                <dd className="mt-2 text-xl md:text-2xl">Maandag 18 januari 2027</dd>
              </div>
              <div className="border-b border-[#ecf0dc]/30 pb-6">
                <dt className="text-sm uppercase tracking-wider text-[#c9d88e]">Reeks</dt>
                <dd className="mt-2 text-xl md:text-2xl">8 weken · 19.45 – 21.15 uur</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wider text-[#c9d88e]">Prijs</dt>
                <dd className="mt-2 text-xl md:text-2xl">€350 voor de volledige reeks</dd>
              </div>
            </dl>

            <a
              href="#contact"
              className="mt-10 inline-flex border-b pb-1 text-lg transition-colors duration-200 hover:text-[#c9d88e]"
              style={{ borderColor: '#c9d88e', fontFamily: 'Mundial-DemiBold, Mundial, sans-serif', fontWeight: 600 }}
            >
              Zin om opnieuw je eigen kracht te voelen?
            </a>
            <p className="mt-3 leading-relaxed text-[#ecf0dc]/90">Stuur me een berichtje. Ik vertel je graag meer over het traject.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
