import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}assets/aistudio/image_af6c49ca.png`;
const JRL_SEAL_SRC = `${import.meta.env.BASE_URL}assets/aistudio/63C7AF86-82E6-4C65-90A4-7ECA52F2379D_aa0f906d.png`;

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
}

export function LanyardIdCard() {
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const containerRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const strapBaseRef = useRef<SVGPathElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);
  const strapTextPathRef = useRef<SVGPathElement>(null);
  const claspRef = useRef<HTMLDivElement>(null);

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

  const restLengthRef = useRef(330);

  useEffect(() => {
    const updateRestLength = () => {
      restLengthRef.current = Math.max(240, Math.min(395, window.innerHeight * 0.37));
    };
    updateRestLength();
    window.addEventListener('resize', updateRestLength, { passive: true });
    return () => window.removeEventListener('resize', updateRestLength);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      // Gentle initial pendulum swing when entering the page
      physicsRef.current.x = 18;
      physicsRef.current.angle = -4.5;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const p = physicsRef.current;
      const restLen = restLengthRef.current;

      if (!dragRef.current.active) {
        // Damped spring-pendulum physics back to natural hanging rest
        const stiffness = 62;
        const damping = 5.4;
        const ax = -stiffness * p.x - damping * p.vx;
        const ay = -stiffness * 1.4 * p.y - damping * 1.3 * p.vy;

        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Target rotation driven by horizontal displacement and velocity
        const targetAngle = Math.max(-24, Math.min(24, -p.x * 0.16 - p.vx * 0.012));
        const aa = 95 * (targetAngle - p.angle) - 8 * p.va;
        p.va += aa * dt;
        p.angle += p.va * dt;
      }

      // Compute anchor (top center of widget) -> clasp position
      const anchorX = 120;
      const anchorY = -8;
      const attachX = anchorX + p.x;
      const attachY = restLen + p.y;

      // Quadratic bezier control point lags slightly for realistic fabric bend
      const ctrlX = anchorX + p.x * 0.35;
      const ctrlY = (anchorY + attachY) * 0.52;

      const d = `M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY} ${attachX} ${attachY}`;
      if (strapBaseRef.current) strapBaseRef.current.setAttribute('d', d);
      if (strapPathRef.current) strapPathRef.current.setAttribute('d', d);
      if (strapTextPathRef.current) strapTextPathRef.current.setAttribute('d', d);

      if (claspRef.current) {
        claspRef.current.style.transform = `translate3d(${p.x}px, ${restLen - 6 + p.y}px, 0) rotate(${p.angle * 0.55}deg)`;
      }

      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `translate3d(${p.x}px, ${restLen + 22 + p.y}px, 0) rotate(${p.angle}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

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

    // Soft stretch cap so lanyard stays anchored cleanly inside hero
    const rawX = dragRef.current.baseX + dx;
    const rawY = dragRef.current.baseY + dy;
    p.x = Math.max(-180, Math.min(130, rawX));
    p.y = Math.max(-90, Math.min(130, rawY));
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
    if (cardWrapRef.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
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
      className="pointer-events-none absolute top-0 right-[1%] z-30 hidden h-full w-[240px] select-none lg:block xl:right-[4.5%] 2xl:right-[6%]"
      aria-label="Interactive ID badge on lanyard"
    >
      {/* Solid Black Lanyard Sling */}
      <svg
        viewBox="0 0 240 640"
        className="pointer-events-none absolute top-0 left-0 h-[640px] w-[240px] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path id="lanyardTextGuide" ref={strapTextPathRef} d="M 120 -8 Q 120 165 120 330" />
        </defs>

        {/* Crisp subtle edge definition */}
        <path
          ref={strapBaseRef}
          d="M 120 -8 Q 120 165 120 330"
          fill="none"
          stroke="#1E2126"
          strokeWidth="34"
          strokeLinecap="butt"
        />

        {/* Pure solid black sling ribbon */}
        <path
          ref={strapPathRef}
          d="M 120 -8 Q 120 165 120 330"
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
          <textPath href="#lanyardTextGuide" startOffset="6%">
            ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM &nbsp;&nbsp;&nbsp; ● JOHN REY LIM
          </textPath>
        </text>
      </svg>

      {/* Matte Black Metal Swivel Clasp */}
      <div
        ref={claspRef}
        className="pointer-events-none absolute top-0 left-1/2 z-20 -ml-5 flex w-10 origin-top flex-col items-center"
        style={{ transform: 'translate3d(0px, 324px, 0)' }}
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

      {/* Hanging Collectible ID Badge */}
      <div
        ref={cardWrapRef}
        className="pointer-events-auto absolute top-0 left-1/2 z-10 -ml-[88px] w-[176px] origin-top xl:-ml-[108px] xl:w-[216px]"
        style={{
          transform: 'translate3d(0px, 352px, 0)',
          perspective: '1000px',
        }}
      >
        <div
          role="button"
          tabIndex={0}
          aria-label="John Rey Lim ID badge. Drag to swing or click to flip."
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
          className={`relative aspect-[63/92] w-full rounded-[14px] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] ${
            dragging ? 'cursor-grabbing duration-75' : 'cursor-grab duration-300 ease-out'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          }}
        >
          {/* FRONT FACE */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[14px] border border-white/30 p-[6px] shadow-[0_22px_50px_rgba(0,0,0,0.8)]"
            style={{
              backfaceVisibility: 'hidden',
              background:
                'linear-gradient(145deg, #9EA7B3 0%, #E7ECF2 22%, #7D8591 48%, #CFD7E0 72%, #636A75 100%)',
            }}
          >
            {/* Die-cut lanyard punch slot */}
            <div className="mx-auto mb-1 h-[6px] w-9 rounded-full border border-black/30 bg-[#0C0C0C] shadow-inner" />

            {/* Card Interior */}
            <div
              className="relative flex h-[calc(100%-10px)] flex-col justify-between overflow-hidden rounded-[9px] border border-[#5B636E]/60 p-[7px]"
              style={{
                background:
                  'linear-gradient(160deg, #ECEFF3 0%, #D4DBE3 45%, #E3E8EE 75%, #C5CED8 100%)',
              }}
            >
              {/* Specular foil sheen on pointer hover */}
              <div
                className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
                style={{
                  opacity: dragging || tilt.rx !== 0 || tilt.ry !== 0 ? 0.55 : 0.18,
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.65) 0%, rgba(215,226,234,0.18) 38%, transparent 70%)`,
                }}
              />

              {/* Header Bar */}
              <div className="relative z-10 flex items-center justify-between rounded-[4px] border border-[#8A939E] bg-gradient-to-b from-[#F8FAFC] to-[#CBD2DC] px-2 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <span className="truncate font-bold uppercase tracking-tight text-[#12161B] text-[10px] xl:text-[11px]">
                  John Rey Lim
                </span>
                <img
                  src={JRL_SEAL_SRC}
                  alt=""
                  className="h-4 w-4 shrink-0 rounded-full object-cover"
                />
              </div>

              {/* 10-Year Experience Star Rank */}
              <div className="relative z-10 my-[3px] flex items-center justify-end gap-[2px] px-0.5">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="flex h-[9px] w-[9px] items-center justify-center rounded-full bg-gradient-to-br from-[#F59E0B] to-[#B45309] text-[6px] leading-none text-white shadow-xs xl:h-[10px] xl:w-[10px]"
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Portrait Frame */}
              <div className="relative z-10 mx-auto aspect-square w-full overflow-hidden rounded-[4px] border-2 border-[#6B737E] bg-gradient-to-b from-[#1B1F26] to-[#0E1014] p-[3px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)]">
                <div className="h-full w-full overflow-hidden rounded-[2px] bg-[#F3F5F7]">
                  <img
                    src={PORTRAIT_SRC}
                    alt="John Rey Lim"
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Role & Bio Box */}
              <div className="relative z-10 mt-1.5 flex flex-1 flex-col justify-between rounded-[4px] border border-[#7D8691] bg-[#F4F6F8]/95 p-1.5 text-[#171A1F] shadow-inner">
                <div>
                  <p className="font-bold uppercase tracking-wide text-[#111418] text-[7.5px] xl:text-[8.5px]">
                    [ Designer · Data Analyst VA ]
                  </p>
                  <p className="mt-0.5 line-clamp-4 text-[7px] leading-[1.28] text-[#2F353F] xl:text-[7.5px]">
                    Multimedia &amp; Graphic Designer, Video Editor, and Data Analyst VA with over 10
                    years of experience in creative visuals, digital content, and data workflows.
                  </p>
                </div>

                <div className="mt-1 flex items-center justify-between border-t border-[#9DA6B1] pt-0.5 font-bold uppercase tracking-wider text-[#1C2026] text-[7px] tabular-nums xl:text-[7.5px]">
                  <span>EXP / 10+ YRS</span>
                  <span>PH · REMOTE</span>
                </div>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#D7E2EA]/40 bg-[#111317] p-3 text-[#D7E2EA] shadow-[0_22px_50px_rgba(0,0,0,0.85)]"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="mx-auto h-[6px] w-9 rounded-full border border-white/20 bg-[#07080A]" />

            <div className="flex flex-1 flex-col items-center justify-center gap-2.5 text-center">
              <img
                src={JRL_SEAL_SRC}
                alt="JRL Crest"
                className="h-14 w-14 rounded-full border border-[#D7E2EA]/30 object-cover"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white">
                  John Rey Lim
                </p>
                <p className="mt-0.5 text-[9px] uppercase tracking-wider text-[#D7E2EA]/65">
                  Verified Portfolio Pass
                </p>
              </div>
              <div className="w-full space-y-1 border-t border-[#D7E2EA]/15 pt-2 text-[9px] uppercase tracking-wider text-[#D7E2EA]/80">
                <p>Graphic &amp; Book Layout</p>
                <p>Video &amp; Thumbnail Design</p>
                <p>Data Analytics &amp; VA</p>
              </div>
            </div>

            <p className="text-center text-[8px] uppercase tracking-widest text-[#D7E2EA]/45">
              Drag to swing · Click to flip
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
