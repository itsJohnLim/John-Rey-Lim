import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

const ID_FRONT_SRC = `${import.meta.env.BASE_URL}assets/aistudio/1_a0ed1b47.png`;
const ID_BACK_SRC = `${import.meta.env.BASE_URL}assets/aistudio/2_257120f0.png`;

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
}

interface LanyardIdCardProps {
  ready?: boolean;
}

export function LanyardIdCard({ ready = true }: LanyardIdCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const containerRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const strapBaseRef = useRef<SVGPathElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);
  const strapTextPathRef = useRef<SVGPathElement>(null);
  const claspRef = useRef<HTMLDivElement>(null);
  const droppingRef = useRef(false);
  const hasDroppedRef = useRef(false);

  const physicsRef = useRef<PhysicsState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    va: 0,
  });

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    moved: false,
    lastX: 0,
    lastTime: 0,
  });

  const restLengthRef = useRef(375);

  useEffect(() => {
    const updateRestLength = () => {
      const cardW = Math.max(152, Math.min(208, window.innerHeight * 0.21));
      const cardH = cardW * (1004 / 591);
      const maxSafeRestLen = Math.max(180, window.innerHeight - cardH - 155);
      const desiredLen = Math.max(220, Math.min(410, window.innerHeight * 0.4));
      restLengthRef.current = Math.min(desiredLen, maxSafeRestLen);
    };
    updateRestLength();
    window.addEventListener('resize', updateRestLength, { passive: true });
    return () => window.removeEventListener('resize', updateRestLength);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const restLen = restLengthRef.current;

    if (!ready) {
      droppingRef.current = false;
      physicsRef.current = {
        x: 0,
        y: -(restLen + 420),
        vx: 0,
        vy: 0,
        angle: 0,
        va: 0,
      };
      return;
    }

    if (!hasDroppedRef.current) {
      hasDroppedRef.current = true;
      if (reducedMotion) {
        droppingRef.current = false;
        physicsRef.current = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, va: 0 };
      } else {
        droppingRef.current = true;
        physicsRef.current = {
          x: 16,
          y: -(restLen + 360),
          vx: -22,
          vy: 260,
          angle: -5,
          va: 8,
        };
      }
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const p = physicsRef.current;
      const currentRestLen = restLengthRef.current;

      if (!dragRef.current.active) {
        if (droppingRef.current) {
          // Free-fall drop from top of viewport until lanyard catches
          const gravity = 2500;
          p.vy += gravity * dt;
          p.y += p.vy * dt;
          p.x += p.vx * dt;

          const fallAngle = Math.max(-18, Math.min(18, -p.x * 0.14));
          p.angle += (fallAngle - p.angle) * Math.min(1, dt * 8);

          if (p.y >= 0) {
            droppingRef.current = false;
            p.y = 0;
            p.vy *= 0.42;
            p.vx += -38;
            p.va += 36;
          }
        } else {
          const stiffness = 54;
          const damping = 5.6;
          const ax = -stiffness * p.x - damping * p.vx;
          const ay = -stiffness * 1.2 * p.y - damping * 1.15 * p.vy;

          p.vx += ax * dt;
          p.vy += ay * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          const targetAngle = Math.max(-24, Math.min(24, -p.x * 0.16 - p.vx * 0.012));
          const aa = 95 * (targetAngle - p.angle) - 8 * p.va;
          p.va += aa * dt;
          p.angle += p.va * dt;
        }
      }

      const anchorX = 120;
      const anchorY = -8;
      const attachX = anchorX + p.x;
      const attachY = Math.max(-8, currentRestLen + p.y);

      const ctrlX = anchorX + p.x * 0.35;
      const ctrlY = (anchorY + attachY) * 0.52;

      const d = `M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY} ${attachX} ${attachY}`;
      if (strapBaseRef.current) strapBaseRef.current.setAttribute('d', d);
      if (strapPathRef.current) strapPathRef.current.setAttribute('d', d);
      if (strapTextPathRef.current) strapTextPathRef.current.setAttribute('d', d);

      if (claspRef.current) {
        claspRef.current.style.transform = `translate3d(${p.x}px, ${currentRestLen - 6 + p.y}px, 0) rotate(${p.angle * 0.55}deg)`;
      }

      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `translate3d(${p.x}px, ${currentRestLen + 20 + p.y}px, 0) rotate(${p.angle}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ready]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const p = physicsRef.current;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: p.x,
      baseY: p.y,
      moved: false,
      lastX: e.clientX,
      lastTime: performance.now(),
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const cardEl = e.currentTarget;
    const rect = cardEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      setTilt({
        rx: (0.5 - ny) * 14,
        ry: (nx - 0.5) * 16,
        gx: Math.round(nx * 100),
        gy: Math.round(ny * 100),
      });
    }

    if (!dragRef.current.active) return;

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 6) {
      dragRef.current.moved = true;
    }

    const p = physicsRef.current;
    const now = performance.now();
    const dt = Math.max(0.008, (now - dragRef.current.lastTime) / 1000);
    const stepX = e.clientX - dragRef.current.lastX;

    const rawX = dragRef.current.baseX + dx;
    const rawY = dragRef.current.baseY + dy;
    p.x = Math.max(-180, Math.min(130, rawX));
    p.y = Math.max(-90, Math.min(120, rawY));
    p.vx = Math.max(-900, Math.min(900, stepX / dt));
    p.vy = 0;
    p.angle = Math.max(-24, Math.min(24, -p.x * 0.14 - stepX * 0.35));

    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const wasClick = !dragRef.current.moved;
    dragRef.current.active = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (wasClick) {
      setFlipped((prev) => !prev);
      physicsRef.current.va += (flipped ? -1 : 1) * 35;
    }
  };

  const handlePointerLeave = () => {
    if (!dragRef.current.active) {
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
    }
  };

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute top-0 right-[85px] z-30 hidden h-full w-[240px] select-none lg:block xl:right-[115px] 2xl:right-[150px] ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
      aria-label="Interactive ID badge on lanyard"
    >
      {/* Solid Black Lanyard Sling */}
      <svg
        viewBox="0 0 240 680"
        className="pointer-events-none absolute top-0 left-0 h-[680px] w-[240px] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path id="lanyardTextGuide" ref={strapTextPathRef} d="M 120 -8 Q 120 185 120 375" />
        </defs>

        {/* Crisp subtle edge definition */}
        <path
          ref={strapBaseRef}
          d="M 120 -8 Q 120 185 120 375"
          fill="none"
          stroke="#1E2126"
          strokeWidth="34"
          strokeLinecap="butt"
        />

        {/* Pure solid black sling ribbon */}
        <path
          ref={strapPathRef}
          d="M 120 -8 Q 120 185 120 375"
          fill="none"
          stroke="#030303"
          strokeWidth="32"
          strokeLinecap="butt"
        />

        {/* Repeating white monogram label along the sling */}
        <text
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.6"
          dominantBaseline="central"
        >
          <textPath href="#lanyardTextGuide" startOffset="5%">
            ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM
          </textPath>
        </text>
      </svg>

      {/* Matte Black Metal Swivel Clasp */}
      <div
        ref={claspRef}
        className="pointer-events-none absolute top-0 left-1/2 z-20 -ml-5 flex w-10 origin-top flex-col items-center"
        style={{ transform: 'translate3d(0px, 369px, 0)' }}
        aria-hidden="true"
      >
        <div className="h-2.5 w-8 rounded-sm border border-white/25 bg-gradient-to-b from-[#3A404B] to-[#1A1D23] shadow-md" />
        <div className="h-3 w-3.5 rounded-full border-2 border-[#4E5664] bg-[#20242C]" />
        <svg viewBox="0 0 28 30" className="-mt-1 h-7 w-7 drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]">
          <path
            d="M14 2 C9 2 7 6 7 11 C7 16 9 20 14 24 C19 20 21 16 21 11 C21 8 19 6 16 6"
            fill="none"
            stroke="#22272F"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M14 2 C9 2 7 6 7 11 C7 16 9 20 14 24 C19 20 21 16 21 11 C21 8 19 6 16 6"
            fill="none"
            stroke="#6C7687"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Hanging ID Badge (matched to 591x1004 aspect ratio) */}
      <div
        ref={cardWrapRef}
        className="pointer-events-auto absolute top-0 left-1/2 z-10 origin-top"
        style={{
          width: 'clamp(158px, 21.5vh, 212px)',
          marginLeft: 'calc(clamp(158px, 21.5vh, 212px) / -2)',
          transform: 'translate3d(0px, 395px, 0)',
          perspective: '1000px',
        }}
      >
        <div
          role="button"
          tabIndex={0}
          aria-label="John Rey L. Lim ID card. Drag to swing or click to flip between front and back."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          className={`relative aspect-[591/1004] w-full rounded-[14px] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] ${
            dragging ? 'cursor-grabbing duration-75' : 'cursor-grab duration-300 ease-out'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          }}
        >
          {/* FRONT FACE (1.png) */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[14px] border border-white/25 bg-[#032D54] shadow-[0_22px_50px_rgba(0,0,0,0.8)]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <img
              src={ID_FRONT_SRC}
              alt="John Rey L. Lim Virtual Assistant ID Card Front"
              draggable={false}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            {/* Top die-cut lanyard slot */}
            <div
              className="pointer-events-none absolute top-[6px] left-1/2 h-[6px] w-8 -translate-x-1/2 rounded-full border border-white/25 bg-[#0C0C0C] shadow-inner"
              aria-hidden="true"
            />
            {/* Specular sheen on pointer hover */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: dragging || tilt.rx !== 0 || tilt.ry !== 0 ? 0.35 : 0.08,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.55) 0%, rgba(215,226,234,0.12) 38%, transparent 70%)`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* BACK FACE (2.png) */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[14px] border border-white/25 bg-[#032D54] shadow-[0_22px_50px_rgba(0,0,0,0.8)]"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <img
              src={ID_BACK_SRC}
              alt="John Rey L. Lim National Government ID QR Verification Back"
              draggable={false}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            {/* Top die-cut lanyard slot */}
            <div
              className="pointer-events-none absolute top-[6px] left-1/2 h-[6px] w-8 -translate-x-1/2 rounded-full border border-white/25 bg-[#0C0C0C] shadow-inner"
              aria-hidden="true"
            />
            {/* Specular sheen on pointer hover */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: dragging || tilt.rx !== 0 || tilt.ry !== 0 ? 0.35 : 0.08,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.55) 0%, rgba(215,226,234,0.12) 38%, transparent 70%)`,
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
