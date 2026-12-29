import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { DangleWordmark } from './DangleWordmark';

interface HeaderProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { href: '#works', label: 'الأعمال' },
  { href: '#services', label: 'الخدمات' },
  { href: '#process', label: 'مسار العمل' },
];

export function Header({ onStartProject }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#F8F5EE]/95 backdrop-blur-md border-b border-[#66023C]/12'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single Wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66023C] rounded-md"
          aria-label="Reema — العودة للأعلى"
        >
          <DangleWordmark variant="compact" tone="raspberry" />
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1E0714]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#66023C] border-b border-transparent hover:border-[#66023C] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#66023C] px-5 py-2.5 text-sm font-semibold text-[#CAD183] hover:bg-[#4E012E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66023C] focus-visible:ring-offset-2"
          >
            اطلب مشروعك
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#66023C]/20 text-[#66023C] hover:bg-[#66023C]/5 transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#66023C]/10 bg-[#F8F5EE] px-5 py-5">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-base font-medium text-[#1E0714] border-b border-[#66023C]/10 hover:text-[#66023C]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartProject();
              }}
              className="mt-2 w-full rounded-full bg-[#66023C] px-5 py-3 text-sm font-semibold text-[#CAD183] hover:bg-[#4E012E] transition-colors"
            >
              اطلب مشروعك
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
