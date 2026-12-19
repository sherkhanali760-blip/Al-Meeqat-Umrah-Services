import { SERVICES } from '../data/umrahData';
import { EightPointStar, ResilientImage } from './GeometricMotif';

export function ServicesSection() {
  const [featured, stayService, transferService, guidanceService] = SERVICES;

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F8F9F7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14 md:mb-16">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#946D24] mb-3">
            <EightPointStar className="w-3.5 h-3.5" />
            <span>Our Services</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-[#141E1B] leading-[1.12] tracking-[-0.01em] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Every detail arranged so your focus stays on worship
          </h2>
          <p className="text-base text-[#55615C] leading-relaxed">
            Whether travelling alone, with your spouse, or alongside elderly parents, our desk
            coordinates each logistical step transparently from your first message home.
          </p>
        </div>

        {/* Asymmetric editorial bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured wide card (Service 01) */}
          <article className="lg:col-span-7 border border-[#E1E5E2] bg-white rounded-sm overflow-hidden flex flex-col">
            {featured.image && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9ECE9]">
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  fallbackLabel="Masjid an-Nabawi · Madinah"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs text-[#55615C] tracking-wide mb-2 tabular-nums">
                  {featured.subtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141E1B] mb-3">
                  {featured.number}. {featured.title}
                </h3>
                <p className="text-base text-[#55615C] leading-relaxed max-w-xl">
                  {featured.description}
                </p>
              </div>
            </div>
          </article>

          {/* Secondary image card (Service 02) */}
          <article className="lg:col-span-5 border border-[#E1E5E2] bg-white rounded-sm overflow-hidden flex flex-col">
            {stayService.image && (
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9ECE9]">
                <ResilientImage
                  src={stayService.image}
                  alt={stayService.imageAlt}
                  fallbackLabel="Haram-Adjacent Suites"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#55615C] tracking-wide mb-2">
                  {stayService.subtitle}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#141E1B] mb-3">
                  {stayService.number}. {stayService.title}
                </h3>
                <p className="text-base text-[#55615C] leading-relaxed">
                  {stayService.description}
                </p>
              </div>
            </div>
          </article>

          {/* Typographic hairline cards (Services 03 & 04) */}
          {[transferService, guidanceService].map((service) => (
            <article
              key={service.number}
              className="lg:col-span-6 border border-[#E1E5E2] bg-white rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs text-[#55615C] tracking-wide">
                    {service.subtitle}
                  </span>
                  <EightPointStar className="w-3.5 h-3.5 text-[#946D24] shrink-0" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141E1B] mb-3">
                  {service.number}. {service.title}
                </h3>
                <p className="text-base text-[#55615C] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
