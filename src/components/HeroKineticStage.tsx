import { ArrowDownLeft } from 'lucide-react';
import { DangleWordmark } from './DangleWordmark';

interface HeroKineticStageProps {
  onStartProject: () => void;
}

export function HeroKineticStage({ onStartProject }: HeroKineticStageProps) {
  return (
    <section
      id="top"
      className="surface-linen relative min-h-[88vh] pt-24 pb-20 sm:pt-28 sm:pb-24 overflow-hidden flex flex-col justify-center"
    >
      {/* Subtle ambient color pools from Raspberry & Pistachio palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#CAD183]/28 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[320px] w-[500px] rounded-full bg-[#66023C]/8 blur-[120px]"
      />

      {/* Main Center Stage: English Dangling Name FIRST, then clean Arabic statement */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 sm:px-8 text-center">
        <p className="mb-3 text-xs sm:text-sm font-medium text-[#66023C]/80 tracking-wide">
          مصممة ومطورة مواقع · صفحات هبوط · تجارب تفاعلية
        </p>

        {/* First element prominently: English Name "Reema" with capital R and dangling 'a' */}
        <div className="flex justify-center">
          <DangleWordmark variant="hero" tone="raspberry" />
        </div>

        <div className="mx-auto mt-1 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-6">
            <h1 className="text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold tracking-tight text-[#66023C] leading-[1.15] md:text-left">
              صُمّمت بإتقان
            </h1>
            <span
              aria-hidden="true"
              className="hidden md:inline-block h-[3px] w-12 rounded-full bg-[#CAD183]"
            />
            <p className="text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold tracking-tight text-[#1E0714] leading-[1.15] md:text-right">
              والآن تنبض بالحركة
            </p>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#1E0714]/78">
            أهلاً، أنا <strong className="font-semibold text-[#66023C]">ريما</strong> — أبني صفحات هبوط
            سريعة ومقنعة، مواقع شركات ومكاتب، وتجارب ويب تفاعلية ترفع الأداء وتحويل الزوار إلى عملاء.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-2 rounded-full bg-[#66023C] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#CAD183] shadow-[0_14px_30px_-10px_rgba(102,2,60,0.45)] hover:bg-[#4E012E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66023C] focus-visible:ring-offset-2"
            >
              <span>اطلب مشروعك الآن</span>
              <ArrowDownLeft className="h-4 w-4" />
            </button>

            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-full border border-[#66023C]/25 bg-[#F8F5EE]/85 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#66023C] hover:border-[#66023C] hover:bg-[#CAD183]/25 transition-colors whitespace-nowrap shrink-0"
            >
              <span>تصفح الأعمال</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
