import React, { useEffect, useRef, useState } from 'react';

interface DangleWordmarkProps {
  variant?: 'hero' | 'compact' | 'footer';
  tone?: 'raspberry' | 'pistachio' | 'ivory';
  className?: string;
}

const CHAIN_BEAD_COUNT = 11;

export function DangleWordmark({
  variant = 'hero',
  tone = 'raspberry',
  className = '',
}: DangleWordmarkProps) {
  const isHero = variant === 'hero';
  const isFooter = variant === 'footer';
  const isCompact = variant === 'compact';

  const [isDragging, setIsDragging] = useState(false);

  const pendulumBtnRef = useRef<HTMLButtonElement>(null);
  const compactCharmRef = useRef<HTMLSpanElement>(null);
  const chainSvgRef = useRef<SVGSVGElement>(null);
  const eyeletRef = useRef<HTMLSpanElement>(null);

  const maxChainPx = isFooter ? 56 : 92;

  const physicsRef = useRef({
    theta: isHero ? 0.34 : isCompact ? 0.08 : 0.14,
    omega: isHero ? -0.9 : 0,
    drop: isHero ? 0 : 1,
    dropVel: 0,
    dragging: false,
    dragStartX: 0,
    dragStartTheta: 0,
  });
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const textColor =
    tone === 'pistachio'
      ? '#CAD183'
      : tone === 'ivory'
        ? '#F8F5EE'
        : '#66023C';

  const chainStroke = tone === 'raspberry' ? '#9A9EA6' : '#D4D9C7';
  const beadHighlight = '#FFFFFF';
  const accentBead = tone === 'raspberry' ? '#CAD183' : '#66023C';

  // Direct DOM transform updates — ZERO React state re-renders per animation frame
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyDOM = () => {
      const p = physicsRef.current;
      const deg = (p.theta * 180) / Math.PI;

      if (isCompact) {
        if (compactCharmRef.current) {
          compactCharmRef.current.style.transform = `rotate(${deg}deg)`;
        }
        return;
      }

      if (pendulumBtnRef.current) {
        pendulumBtnRef.current.style.transform = `translate3d(-50%, 0, 0) rotate(${deg}deg)`;
      }
      if (chainSvgRef.current) {
        chainSvgRef.current.style.height = `${Math.max(4, p.drop * maxChainPx)}px`;
      }
      if (eyeletRef.current) {
        eyeletRef.current.style.opacity = `${Math.min(1, p.drop * 1.6)}`;
      }
    };

    if (prefersReduced) {
      physicsRef.current.drop = 1;
      physicsRef.current.theta = isCompact ? 0.04 : 0.06;
      applyDOM();
      return;
    }

    lastTimeRef.current = performance.now();
    let ambientPhase = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;
      const p = physicsRef.current;
      ambientPhase += dt * 1.45;

      if (!isCompact) {
        if (p.drop < 0.999 || Math.abs(p.dropVel) > 0.001) {
          const dropK = 140;
          const dropDamping = 11.5;
          const dropAcc = -dropK * (p.drop - 1) - dropDamping * p.dropVel;
          p.dropVel += dropAcc * dt;
          p.drop += p.dropVel * dt;
        } else {
          p.drop = 1;
          p.dropVel = 0;
        }
      }

      if (!p.dragging) {
        const gravityK = isHero ? 26 : 30;
        const damping = isHero ? 1.55 : 2.2;
        const gentleBreeze = isHero
          ? Math.sin(ambientPhase) * 0.42
          : isCompact
            ? Math.sin(ambientPhase) * 0.1
            : Math.sin(ambientPhase) * 0.16;
        const alpha = -gravityK * Math.sin(p.theta) - damping * p.omega + gentleBreeze;
        p.omega += alpha * dt;
        p.theta += p.omega * dt;
        if (Math.abs(p.theta) > 1.05) {
          p.theta = Math.sign(p.theta) * 1.05;
          p.omega *= -0.45;
        }
      }

      applyDOM();
      rafRef.current = requestAnimationFrame(tick);
    };

    applyDOM();

    const startDelay = isHero ? 320 : 0;
    let delayTimer: number | null = null;
    if (startDelay > 0) {
      delayTimer = window.setTimeout(() => {
        physicsRef.current.dropVel = 3.2;
        rafRef.current = requestAnimationFrame(tick);
      }, startDelay);
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      if (delayTimer) window.clearTimeout(delayTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHero, isCompact, maxChainPx]);

  const kickPendulum = (strength = 3.2) => {
    const p = physicsRef.current;
    const dir = p.theta >= 0 ? -1 : 1;
    p.omega += dir * strength;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isCompact) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    physicsRef.current.dragging = true;
    physicsRef.current.dragStartX = e.clientX;
    physicsRef.current.dragStartTheta = physicsRef.current.theta;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!physicsRef.current.dragging) return;
    const dx = e.clientX - physicsRef.current.dragStartX;
    const nextTheta = Math.max(
      -0.95,
      Math.min(0.95, physicsRef.current.dragStartTheta - dx * 0.008)
    );
    physicsRef.current.theta = nextTheta;
    physicsRef.current.omega = 0;
  };

  const handlePointerUp = () => {
    if (!physicsRef.current.dragging) return;
    physicsRef.current.dragging = false;
    setIsDragging(false);
  };

  const replayDrop = () => {
    physicsRef.current.drop = 0;
    physicsRef.current.dropVel = 2.6;
    physicsRef.current.theta = 0.42;
    physicsRef.current.omega = -1.6;
  };

  if (isCompact) {
    return (
      <span
        dir="ltr"
        lang="en"
        onMouseEnter={() => kickPendulum(2.4)}
        className={`wordmark-font inline-flex items-baseline select-none font-bold tracking-[-0.03em] leading-none whitespace-nowrap shrink-0 ${className}`}
        style={{ color: textColor, fontSize: '1.6rem' }}
      >
        <span>Reem</span>
        <span
          ref={compactCharmRef}
          className="relative inline-block origin-top ml-[0.02em]"
          style={{ willChange: 'transform', top: '0.18em' }}
        >
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 -top-[6px] h-[7px] w-[1.5px] rounded-full opacity-80"
            style={{ backgroundColor: chainStroke }}
          />
          a
        </span>
      </span>
    );
  }

  const fontSizeClass = isFooter
    ? 'text-[clamp(3.25rem,8vw,5.75rem)]'
    : 'text-[clamp(4.5rem,13.5vw,10.5rem)]';

  return (
    <div
      dir="ltr"
      lang="en"
      className={`relative inline-flex flex-col items-center select-none ${className}`}
    >
      <div
        className={`wordmark-font relative inline-flex items-baseline font-bold tracking-[-0.035em] leading-[0.86] ${fontSizeClass}`}
        style={{ color: textColor }}
        aria-label="Reema"
      >
        <span className="inline-block">R</span>
        <span className="inline-block">e</span>
        <span className="inline-block">e</span>
        <span className="inline-block">m</span>

        {/* Anchor point where the final lowercase 'a' detaches and hangs on a beaded chain */}
        <span
          className="relative inline-block ml-[0.02em]"
          style={{ width: '0.62em', height: '0.62em' }}
        >
          <span
            ref={eyeletRef}
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-[0.08em] rounded-full border-2"
            style={{
              width: isFooter ? 9 : 13,
              height: isFooter ? 9 : 13,
              borderColor: chainStroke,
              backgroundColor: accentBead,
              opacity: isHero ? 0 : 1,
            }}
          />

          {/* Swinging Pendulum Assembly (Chain + 'a' Charm) */}
          <button
            ref={pendulumBtnRef}
            type="button"
            onClick={isHero ? replayDrop : () => kickPendulum(4.2)}
            onMouseEnter={() => kickPendulum(2.8)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="حرك حرف a المعلّق في اسم Reema"
            title="اضغط أو اسحب لتحريك حرف a"
            className={`group absolute left-1/2 top-[0.1em] origin-top focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66023C] focus-visible:ring-offset-4 rounded-xl ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              transform: 'translate3d(-50%, 0, 0)',
              willChange: 'transform',
            }}
          >
            {/* Beaded Metallic Chain SVG */}
            <svg
              ref={chainSvgRef}
              width={isFooter ? 16 : 22}
              viewBox={`0 0 22 ${maxChainPx}`}
              preserveAspectRatio="none"
              className="mx-auto block overflow-visible pointer-events-none"
              style={{ height: isHero ? 4 : maxChainPx }}
              aria-hidden="true"
            >
              <line
                x1="11"
                y1="0"
                x2="11"
                y2={maxChainPx}
                stroke={chainStroke}
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              {Array.from({ length: CHAIN_BEAD_COUNT }).map((_, i) => {
                const cy = 6 + (i * (maxChainPx - 12)) / (CHAIN_BEAD_COUNT - 1);
                const isAccent = i === CHAIN_BEAD_COUNT - 2;
                return (
                  <g key={i}>
                    <circle
                      cx="11"
                      cy={cy}
                      r={isAccent ? 4.4 : 3.2}
                      fill={isAccent ? accentBead : chainStroke}
                      stroke={tone === 'raspberry' ? '#51545C' : '#66023C'}
                      strokeWidth="0.6"
                    />
                    <circle
                      cx="9.8"
                      cy={cy - 1.1}
                      r={isAccent ? 1.3 : 0.95}
                      fill={beadHighlight}
                      opacity="0.88"
                    />
                  </g>
                );
              })}
            </svg>

            {/* The Dangling Letter 'a' with subtle jump-ring clasp */}
            <span
              className="relative -mt-[0.14em] block font-bold leading-none transition-filter duration-150 group-hover:brightness-110"
              style={{
                color: textColor,
                textShadow:
                  tone === 'raspberry'
                    ? '0 10px 22px rgba(102, 2, 60, 0.2)'
                    : '0 10px 24px rgba(24, 3, 15, 0.35)',
              }}
            >
              <span
                aria-hidden="true"
                className="mx-auto -mb-[0.1em] block rounded-full border-2"
                style={{
                  width: isFooter ? 10 : 14,
                  height: isFooter ? 10 : 14,
                  borderColor: chainStroke,
                }}
              />
              a
            </span>
          </button>
        </span>
      </div>

      {/* Reserve vertical breathing space so the dangling letter never overlaps text below */}
      <div
        aria-hidden="true"
        style={{ height: isFooter ? '6.25rem' : 'clamp(7.5rem, 15vw, 12.25rem)' }}
      />
    </div>
  );
}
