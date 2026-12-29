import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { WORK_SCREENS, type WorkScreen } from '../data/portfolio';

interface LightboxModalProps {
  screen: WorkScreen | null;
  onClose: () => void;
  onSelect: (screen: WorkScreen) => void;
}

export function LightboxModal({ screen, onClose, onSelect }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [screen?.id]);

  useEffect(() => {
    if (!screen) return;

    const currentIdx = WORK_SCREENS.findIndex((s) => s.id === screen.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        const next = WORK_SCREENS[(currentIdx + 1) % WORK_SCREENS.length];
        onSelect(next);
      }
      if (e.key === 'ArrowRight') {
        const prev =
          WORK_SCREENS[(currentIdx - 1 + WORK_SCREENS.length) % WORK_SCREENS.length];
        onSelect(prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [screen, onClose, onSelect]);

  if (!screen) return null;

  const currentIdx = WORK_SCREENS.findIndex((s) => s.id === screen.id);
  const goNext = () =>
    onSelect(WORK_SCREENS[(currentIdx + 1) % WORK_SCREENS.length]);
  const goPrev = () =>
    onSelect(
      WORK_SCREENS[(currentIdx - 1 + WORK_SCREENS.length) % WORK_SCREENS.length]
    );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`معاينة ${screen.projectTitle} — ${screen.title}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14030D]/92 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-6xl max-h-[94vh] grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] overflow-hidden rounded-[26px] bg-[#230717] border border-[#CAD183]/22 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'تصغير الصورة' : 'تكبير الصورة بدقة كاملة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#66023C]/90 text-[#CAD183] border border-[#CAD183]/25 hover:bg-[#CAD183] hover:text-[#66023C] transition-colors"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المعاينة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F5EE] text-[#66023C] hover:bg-[#CAD183] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* High-Resolution Image Viewport */}
        <div
          className={`relative flex items-center justify-center bg-[#12030B] p-4 sm:p-8 max-h-[58vh] lg:max-h-[94vh] ${
            zoomed ? 'overflow-auto items-start' : 'overflow-hidden'
          }`}
        >
          <img
            src={screen.src}
            alt={screen.alt}
            referrerPolicy="no-referrer"
            onClick={() => setZoomed((z) => !z)}
            className={`rounded-2xl shadow-2xl transition-transform duration-300 cursor-zoom-in ${
              zoomed
                ? 'w-[760px] max-w-none cursor-zoom-out'
                : 'max-h-[52vh] lg:max-h-[82vh] w-auto object-contain'
            }`}
          />
        </div>

        {/* Project Details & Navigation */}
        <div className="flex flex-col justify-between p-6 sm:p-8 overflow-y-auto max-h-[36vh] lg:max-h-[94vh] text-[#F8F5EE]">
          <div className="space-y-5">
            <div className="text-xs font-medium text-[#CAD183] tabular-nums">
              <span>
                {String(currentIdx + 1).padStart(2, '0')} /{' '}
                {String(WORK_SCREENS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              <span>{screen.categoryLabel}</span>
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              <span>{screen.year}</span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {screen.projectTitle}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#CAD183]">
                {screen.title}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#F8F5EE]/82">
              {screen.summary}
            </p>

            <div className="border-t border-[#CAD183]/15 pt-5 space-y-2.5">
              <p className="text-xs font-semibold text-[#CAD183]">أبرز ما يميز العمل</p>
              <ul className="space-y-2 text-sm text-[#F8F5EE]/82">
                {screen.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CAD183]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#CAD183]/15 pt-5">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-2 rounded-full border border-[#CAD183]/28 px-4 py-2 text-sm font-medium text-[#F8F5EE] hover:bg-[#CAD183] hover:text-[#66023C] transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronRight className="h-4 w-4" />
              <span>السابق</span>
            </button>

            <span className="hidden sm:inline text-xs text-[#F8F5EE]/55">
              {screen.screenType}
            </span>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#CAD183] px-4 py-2 text-sm font-semibold text-[#66023C] hover:bg-[#DFE4AD] transition-colors whitespace-nowrap shrink-0"
            >
              <span>التالي</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
