import { IMAGES, JOURNEY_STEPS, TESTIMONIALS } from '../data/umrahData';
import { EightPointStar, ResilientImage } from './GeometricMotif';

export function JourneySection() {
  return (
    <section id="journey" className="py-20 md:py-28 bg-[#F8F9F7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* 4-step pilgrimage rhythm beside architectural photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#946D24] mb-3">
                <EightPointStar className="w-3.5 h-3.5" />
                <span>How It Unfolds</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-[#141E1B] leading-[1.12] tracking-[-0.01em] mb-10"
                style={{ textWrap: 'balance' }}
              >
                From your first inquiry to returning home
              </h2>

              <ol className="divide-y divide-[#E1E5E2] border-y border-[#E1E5E2]">
                {JOURNEY_STEPS.map((step) => (
                  <li key={step.number} className="py-6 grid grid-cols-[2.75rem_1fr] gap-4">
                    <span className="font-display text-2xl font-semibold text-[#946D24] tabular-nums leading-none pt-0.5">
                      {step.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-2xl font-semibold text-[#141E1B] leading-snug">
                          {step.title}
                        </h3>
                        <span className="text-xs text-[#55615C]">{step.timing}</span>
                      </div>
                      <p className="text-sm sm:text-base text-[#55615C] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[320px] rounded-sm overflow-hidden border border-[#E1E5E2] bg-[#E9ECE9]">
              <ResilientImage
                src={IMAGES.islamicArches}
                alt="Sunlit classical Islamic marble courtyard arches casting rhythmic afternoon shadows"
                fallbackLabel="Sacred Architectural Calm"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-[#55615C]">
              Guided small groups keep every Ziyarat morning unhurried and deeply reflective.
            </p>
          </div>
        </div>

        {/* Adjacent pilgrim reflections */}
        <div
          id="testimonials"
          className="mt-20 md:mt-28 pt-16 border-t border-[#E1E5E2]"
        >
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#946D24] mb-3">
              <EightPointStar className="w-3.5 h-3.5" />
              <span>Pilgrim Reflections</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#141E1B] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Notes from families we have guided
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#E1E5E2] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-base text-[#27312E] leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-[#E1E5E2]">
                  <p className="font-semibold text-sm text-[#141E1B]">{item.name}</p>
                  <p className="text-xs text-[#55615C] mt-0.5">
                    {item.origin}
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    {item.journey}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
