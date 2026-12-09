import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface LiquidGlassNavButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
}

interface RippleState {
  id: number;
  x: number;
  y: number;
}

export function LiquidGlassNavButton({
  children,
  href,
  onClick,
}: LiquidGlassNavButtonProps) {
  const elRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 20, active: false });
  const [tilt, setTilt] = useState({ tx: 0, ty: 0 });
  const [ripples, setRipples] = useState<RippleState[]>([]);

  const updatePointer = (e: MouseEvent<HTMLElement>) => {
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    // Subtle magnetic fluid pull toward cursor
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTilt({ tx: nx * 3, ty: ny * 2.5 });
  };

  const handleLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setTilt({ tx: 0, ty: 0 });
  };

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  };

  const sharedClassName =
    'liquid-glass-btn group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#E6EFF6] whitespace-nowrap shrink-0 select-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em] md:px-5 md:py-2.5 md:text-sm lg:px-7 lg:py-2.5 lg:text-base';

  const sharedStyle = {
    transform: `translate3d(${tilt.tx}px, ${tilt.ty}px, 0)`,
  };

  const innerLayers = (
    <>
      {/* Moving liquid caustic lens highlight following pointer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0.45,
          background: `radial-gradient(120px circle at ${coords.x}% ${coords.y}%, rgba(255, 255, 255, 0.34) 0%, rgba(215, 226, 234, 0.14) 38%, transparent 72%)`,
        }}
      />

      {/* Crisp curved top-edge glass refraction crescent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-[1px] h-[44%] rounded-full bg-gradient-to-b from-white/35 via-white/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Sweeping diagonal specular sheen on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 -translate-x-full rotate-[22deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]"
      />

      {/* Click droplet ripple */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="liquid-glass-ripple pointer-events-none absolute rounded-full"
          style={{
            left: r.x,
            top: r.y,
          }}
        />
      ))}

      {/* Crisp Foreground Label */}
      <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] transition-colors duration-200 group-hover:text-white">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        onMouseMove={updatePointer}
        onMouseEnter={updatePointer}
        onMouseLeave={handleLeave}
        onClick={(e) => {
          triggerRipple(e);
          onClick?.();
        }}
        className={sharedClassName}
        style={sharedStyle}
      >
        {innerLayers}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type="button"
      onMouseMove={updatePointer}
      onMouseEnter={updatePointer}
      onMouseLeave={handleLeave}
      onClick={(e) => {
        triggerRipple(e);
        onClick?.();
      }}
      className={sharedClassName}
      style={sharedStyle}
    >
      {innerLayers}
    </button>
  );
}
