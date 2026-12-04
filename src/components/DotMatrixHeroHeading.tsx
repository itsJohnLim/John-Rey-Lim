import { useEffect, useRef, useState } from 'react';

interface DotPoint {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  r: number;
}

interface DotMatrixHeroHeadingProps {
  text?: string;
  ready?: boolean;
}

const FONT_FAMILY = '"Kanit", sans-serif';
const BONE_COLOR = '#ECEAE4';
const ACID_COLOR = '#D4FF3F';

export function DotMatrixHeroHeading({
  text = "HI, I'M JOHN",
  ready = true,
}: DotMatrixHeroHeadingProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readyRef = useRef(ready);
  const hasStartedAssemblyRef = useRef(ready);
  const [canvasHeight, setCanvasHeight] = useState<number>(180);

  readyRef.current = ready;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pts: DotPoint[] = [];
    let mx = -9999;
    let my = -9999;
    let lastW = 0;
    let rafId = 0;
    let isVisible = true;
    let assemblyStartTime = readyRef.current ? performance.now() : 0;

    const applyFont = (
      targetCtx: CanvasRenderingContext2D,
      fontSize: number,
    ) => {
      targetCtx.font = `900 ${fontSize}px ${FONT_FAMILY}`;
      if ('letterSpacing' in targetCtx) {
        (targetCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${(-fontSize * 0.02).toFixed(2)}px`;
      }
    };

    const buildDots = (settled: boolean) => {
      const containerW = wrap.clientWidth;
      if (containerW <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isMobile = containerW < 640;

      // Measure Kanit 900 width and fit cleanly across container width
      const offscreen = document.createElement('canvas');
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      const baseFs = 200;
      applyFont(octx, baseFs);
      const measuredW = Math.max(1, octx.measureText(text).width);

      const targetW = containerW * (isMobile ? 0.96 : 0.95);
      const maxDesktopFs = Math.max(100, window.innerHeight * 0.25);
      const fs = isMobile
        ? Math.max(46, (baseFs * targetW) / measuredW)
        : Math.min((baseFs * targetW) / measuredW, maxDesktopFs);

      const padX = isMobile ? 6 : 20;
      const padY = Math.round(fs * 0.18);
      const glyphH = Math.round(fs * 0.86);

      width = containerW;
      height = glyphH + padY * 2;
      setCanvasHeight(height);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = width;
      offscreen.height = height;
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#FFFFFF';
      applyFont(octx, fs);
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(text, width / 2, height / 2 + fs * 0.02, Math.max(1, width - padX * 2));

      const gap = Math.max(3, Math.round(fs / 28));
      const dotR = +(gap * 0.28).toFixed(2);
      const imgData = octx.getImageData(0, 0, width, height).data;

      pts = [];
      const isSettled = reduceMotion || settled;
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            pts.push({
              hx: x,
              hy: y,
              x: isSettled ? x : x + (Math.random() - 0.5) * width * 0.55,
              y: isSettled ? y : height + Math.random() * height * 0.65,
              vx: 0,
              vy: 0,
              delay: (x / Math.max(1, width)) * 0.65 + Math.random() * 0.2,
              r: dotR,
            });
          }
        }
      }

      lastW = containerW;
      if (settled) {
        assemblyStartTime = performance.now() - 10000;
      } else if (readyRef.current) {
        assemblyStartTime = performance.now();
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (readyRef.current && !hasStartedAssemblyRef.current) {
        hasStartedAssemblyRef.current = true;
        assemblyStartTime = performance.now();
      }

      const elapsed =
        readyRef.current && assemblyStartTime > 0
          ? (performance.now() - assemblyStartTime) / 1000
          : 0;
      const radius = width < 640 ? 64 : 130;
      const radiusSq = radius * radius;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduceMotion && readyRef.current) {
          let ax = elapsed > p.delay ? (p.hx - p.x) * 0.08 : 0;
          let ay = elapsed > p.delay ? (p.hy - p.y) * 0.08 : 0;

          const dx = p.x - mx;
          const dy = p.y - my;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 7.5;
            const angle = Math.atan2(dy, dx);
            ax += Math.cos(angle) * force;
            ay += Math.sin(angle) * force;
          }

          p.vx = (p.vx + ax) * 0.82;
          p.vy = (p.vy + ay) * 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }

        const displaced = Math.hypot(p.x - p.hx, p.y - p.hy);
        ctx.fillStyle = displaced > 5.5 ? ACID_COLOR : BONE_COLOR;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signature neon dot following cursor while interacting with the dot-matrix headline
      if (
        !reduceMotion &&
        mx >= -24 &&
        mx <= width + 24 &&
        my >= -16 &&
        my <= height + 16
      ) {
        ctx.fillStyle = ACID_COLOR;
        ctx.beginPath();
        ctx.arc(mx, my, width < 640 ? 4 : 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const start = () => {
      buildDots(false);
      if (rafId) window.cancelAnimationFrame(rafId);
      drawFrame();
    };

    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId && !reduceMotion && pts.length > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });
    io.observe(canvas);

    let fontCancelled = false;
    if (document.fonts?.load) {
      document.fonts
        .load(`900 120px "Kanit"`)
        .then(() => {
          if (!fontCancelled) start();
        })
        .catch(() => {
          if (!fontCancelled) start();
        });
    } else {
      start();
    }

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mx = clientX - rect.left;
      my = clientY - rect.top;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (mx >= 0 && mx <= width && my >= 0 && my <= height) {
        const burstRadius = width < 640 ? 90 : 165;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < burstRadius && dist > 0.01) {
            const impulse = (1 - dist / burstRadius) * 18;
            p.vx += (dx / dist) * impulse;
            p.vy += (dy / dist) * impulse;
          }
        }
      }
    };

    const onPointerLeave = () => {
      mx = -9999;
      my = -9999;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!wrap) return;
        if (wrap.clientWidth === lastW) return;
        buildDots(true);
        if (reduceMotion || !rafId) drawFrame();
      }, 150);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    return () => {
      fontCancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [text]);

  return (
    <div
      ref={wrapRef}
      className="relative mt-4 w-full select-none sm:mt-2 md:-mt-3"
      style={{ height: `${canvasHeight}px` }}
    >
      <h1 className="sr-only">Hi, i&apos;m john</h1>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block w-full"
      />
    </div>
  );
}
