import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { WORK_SCREENS, type WorkScreen } from '../data/portfolio';

interface MotionLabShowcaseProps {
  onSelectScreen: (screen: WorkScreen) => void;
}

export function MotionLabShowcase({ onSelectScreen }: MotionLabShowcaseProps) {
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dims, setDims] = useState({ radius: 340, cardW: 210, cardH: 350, stageH: 480 });

  const cylinderRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const radiusRef = useRef(340);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
  });

  const count = WORK_SCREENS.length;
  const stepDeg = 360 / count;

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      let next;
      if (w < 480) {
        next = { radius: 225, cardW: 162, cardH: 270, stageH: 360 };
      } else if (w < 768) {
        next = { radius: 275, cardW: 186, cardH: 310, stageH: 420 };
      } else if (w < 1100) {
        next = { radius: 335, cardW: 206, cardH: 344, stageH: 470 };
      } else {
        next = { radius: 390, cardW: 230, cardH: 384, stageH: 520 };
      }
      radiusRef.current = next.radius;
      setDims(next);
    };

    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  // Direct GPU DOM animation loop — ZERO React re-renders per frame, ZERO CSS transition fights
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const autoSpeed = prefersReduced ? 0 : 14; // degrees per second
    let raf = 0;
    let last = performance.now();

    const applyTransform = () => {
      const el = cylinderRef.current;
      if (!el) return;
      el.style.transform = `translate3d(0, 0, -${radiusRef.current}px) rotateX(-5deg) rotateY(${-angleRef.current}deg)`;
    };

    applyTransform();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!dragRef.current.active) {
        if (targetAngleRef.current !== null) {
          // Smooth exponential glide when stepping with prev/next buttons
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.08) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            const ease = 1 - Math.exp(-8 * dt);
            angleRef.current += diff * ease;
          }
        } else {
          // Natural inertial momentum decay after flick/drag
          if (Math.abs(velocityRef.current) > 0.4) {
            angleRef.current += velocityRef.current * dt;
            velocityRef.current *= Math.exp(-4.2 * dt);
          } else {
            velocityRef.current = 0;
          }

          if (!pausedRef.current && autoSpeed > 0) {
            angleRef.current += autoSpeed * dt;
          }
        }
      }

      applyTransform();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    targetAngleRef.current = null;
    velocityRef.current = 0;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.lastX;
    const dt = Math.max(0.008, (now - dragRef.current.lastTime) / 1000);

    if (Math.abs(e.clientX - dragRef.current.startX) > 8) {
      dragRef.current.moved = true;
    }

    const deltaDeg = -dx * 0.28;
    angleRef.current += deltaDeg;
    velocityRef.current = deltaDeg / dt;

    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    // Clamp release velocity for pleasant glide
    velocityRef.current = Math.max(-220, Math.min(220, velocityRef.current));
    setIsDragging(false);
  };

  const stepBy = (dir: number) => {
    setPaused(true);
    const base = targetAngleRef.current ?? angleRef.current;
    const snapped = Math.round(base / stepDeg) * stepDeg;
    targetAngleRef.current = snapped + dir * stepDeg;
    velocityRef.current = 0;
  };

  return (
    <section
      id="works"
      aria-label="الأعمال"
      className="surface-raspberry-weave relative overflow-hidden py-20 sm:py-28 text-[#F8F5EE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-[#CAD183] leading-tight">
            الأعمال
          </h2>
        </div>

        {/* GPU-composited 3D Rotating Carousel — zero re-renders per frame */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          className={`relative mx-auto flex w-full items-center justify-center select-none touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            height: `${dims.stageH}px`,
            perspective: '1300px',
            WebkitPerspective: '1300px',
          }}
        >
          <div
            ref={cylinderRef}
            className="relative"
            style={{
              width: `${dims.cardW}px`,
              height: `${dims.cardH}px`,
              transformStyle: 'preserve-3d',
              WebkitTransformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {WORK_SCREENS.map((screen, idx) => {
              const itemDeg = idx * stepDeg;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => {
                    if (!dragRef.current.moved) {
                      onSelectScreen(screen);
                    }
                  }}
                  aria-label={`معاينة ${screen.projectTitle} — ${screen.title}`}
                  className="group absolute inset-0 overflow-hidden rounded-[22px] bg-[#17040F] shadow-[0_26px_54px_-16px_rgba(10,1,6,0.68)] ring-1 ring-[#CAD183]/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CAD183]"
                  style={{
                    transform: `rotateY(${itemDeg}deg) translateZ(${dims.radius}px)`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    willChange: 'transform',
                  }}
                >
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    draggable={false}
                    decoding="async"
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top pointer-events-none"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Carousel Playback Controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="العمل السابق"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CAD183]/30 text-[#CAD183] hover:bg-[#CAD183] hover:text-[#66023C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CAD183]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              targetAngleRef.current = null;
              setPaused((p) => !p);
            }}
            aria-label={paused ? 'تشغيل الدوران' : 'إيقاف الدوران مؤقتاً'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#CAD183] text-[#66023C] hover:bg-[#DFE4AD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CAD183]"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="العمل التالي"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CAD183]/30 text-[#CAD183] hover:bg-[#CAD183] hover:text-[#66023C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CAD183]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
