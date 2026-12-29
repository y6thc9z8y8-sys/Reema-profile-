import { ArrowLeft } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  return (
    <section id="services" className="surface-linen py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Sticky Editorial Heading Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#66023C]">
              الخدمات التي أقدمها
            </p>
            <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-[#1E0714]">
              حلول رقمية مصممة
              <span className="block text-[#66023C]">للإقناع والسرعة</span>
            </h2>
            <p className="text-base leading-relaxed text-[#1E0714]/76">
              أركز على بناء مواقع وصفحات هبوط واضحة ومرتبة بصرياً، تترك انطباعاً قوياً وتساعد
              عملك على تحويل الزوار إلى عملاء فعليين.
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#66023C] px-6 py-3 text-sm font-semibold text-[#CAD183] hover:bg-[#4E012E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>ناقش مشروعك الآن</span>
                <ArrowLeft className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Editorial Numbered Services List with Hairline Dividers */}
          <div className="lg:col-span-8 border-t border-[#66023C]/16">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group border-b border-[#66023C]/16 py-8 sm:py-10 transition-colors hover:bg-[#CAD183]/14 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-start gap-4 sm:gap-7">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#66023C] tabular-nums leading-none pt-1">
                    {service.number}
                  </span>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#1E0714]">
                        {service.title}
                      </h3>
                      <span
                        dir="ltr"
                        lang="en"
                        className="text-xs font-medium text-[#66023C]/72"
                      >
                        {service.englishSubtitle}
                      </span>
                    </div>

                    <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#1E0714]/76">
                      {service.description}
                    </p>

                    {/* Clean unboxed deliverable separators (zero pill boxes) */}
                    <p className="text-xs sm:text-sm text-[#66023C]/85 pt-1">
                      {service.deliverables.map((item, i) => (
                        <span key={item}>
                          {item}
                          {i < service.deliverables.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#66023C]/35">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="inline-flex items-center gap-1.5 self-start sm:self-center text-sm font-semibold text-[#66023C] border-b border-[#66023C]/35 hover:border-[#66023C] pb-0.5 transition-colors whitespace-nowrap shrink-0 mt-1 sm:mt-0"
                  >
                    <span>اطلب الخدمة</span>
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
