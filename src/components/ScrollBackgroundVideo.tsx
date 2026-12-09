import { useEffect, useRef } from 'react';

const VIDEO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Flower_growing_from_bud_34ca2d3d_6fd00b12.mp4`;
const TARGET_FPS = 25;
const FRAME_INTERVAL_SEC = 1 / TARGET_FPS;

function drawCover(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  srcW: number,
  srcH: number,
  destW: number,
  destH: number,
) {
  if (!srcW || !srcH || !destW || !destH) return;
  const scale = Math.max(destW / srcW, destH / srcH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const offsetX = (destW - drawW) * 0.5;
  const offsetY = (destH - drawH) * 0.5;
  ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
}

export function ScrollBackgroundVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isCancelled = false;
    let objectUrl: string | null = null;
    let rafId = 0;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };
    resizeCanvas();

    const createVideoEl = () => {
      const v = document.createElement('video');
      v.muted = true;
      v.playsInline = true;
      v.preload = 'auto';
      return v;
    };

    const scrubVideo = createVideoEl();
    const cacheVideo = createVideoEl();

    let duration = 10;
    let totalFrames = Math.round(duration * TARGET_FPS); // 250 frames at 25 fps
    let cachedFrames: Array<ImageBitmap | null> = new Array(totalFrames).fill(null);

    let scrubReady = false;
    let lastSeekTime = -1;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    let targetProgress = getScrollProgress();
    let currentProgress = targetProgress;

    const paintFromCache = (progress: number): boolean => {
      const count = cachedFrames.length;
      if (count === 0) return false;

      const exactIdx = progress * (count - 1);
      const idx0 = Math.floor(exactIdx);
      const idx1 = Math.min(count - 1, idx0 + 1);
      const frac = exactIdx - idx0;

      const f0 = cachedFrames[idx0];
      const f1 = cachedFrames[idx1];

      if (f0 && f1) {
        ctx.clearRect(0, 0, vw, vh);
        ctx.globalAlpha = 1;
        drawCover(ctx, f0, f0.width, f0.height, vw, vh);
        if (idx0 !== idx1 && frac > 0.02) {
          ctx.globalAlpha = frac;
          drawCover(ctx, f1, f1.width, f1.height, vw, vh);
          ctx.globalAlpha = 1;
        }
        return true;
      }

      if (f0) {
        ctx.clearRect(0, 0, vw, vh);
        ctx.globalAlpha = 1;
        drawCover(ctx, f0, f0.width, f0.height, vw, vh);
        return true;
      }

      return false;
    };

    const paintFromVideo = () => {
      if (!scrubReady || scrubVideo.readyState < 2) return;
      ctx.clearRect(0, 0, vw, vh);
      ctx.globalAlpha = 1;
      drawCover(
        ctx,
        scrubVideo,
        scrubVideo.videoWidth || 1280,
        scrubVideo.videoHeight || 720,
        vw,
        vh,
      );
    };

    const tick = () => {
      if (isCancelled) return;

      targetProgress = getScrollProgress();
      // Smoothly advance without jumping past intermediate 25fps frames on fast flicks
      const delta = targetProgress - currentProgress;
      const maxStepPerTick = 0.012;
      if (Math.abs(delta) > maxStepPerTick) {
        currentProgress += Math.sign(delta) * Math.min(Math.abs(delta) * 0.22, maxStepPerTick * 2.5);
      } else {
        currentProgress += delta * 0.25;
      }
      if (Math.abs(targetProgress - currentProgress) < 0.0002) {
        currentProgress = targetProgress;
      }

      const activeProgress = reduceMotion ? 0.65 : currentProgress;
      const paintedCache = paintFromCache(activeProgress);

      if (!paintedCache && scrubReady) {
        const endT = Math.max(0.1, duration - FRAME_INTERVAL_SEC);
        const rawTime = activeProgress * endT;
        // Snap fallback seeks to exact 25fps frame boundaries (0.04s increments)
        const quantizedTime = Math.min(
          endT,
          Math.round(rawTime * TARGET_FPS) * FRAME_INTERVAL_SEC,
        );

        if (!scrubVideo.seeking && Math.abs(quantizedTime - lastSeekTime) >= FRAME_INTERVAL_SEC * 0.5) {
          lastSeekTime = quantizedTime;
          try {
            scrubVideo.currentTime = quantizedTime;
          } catch {
            // Ignore transient seek guards before metadata settles
          }
        }
      }

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrubSeeked = () => {
      if (!isCancelled) {
        paintFromVideo();
      }
    };
    scrubVideo.addEventListener('seeked', onScrubSeeked);

    const startSequentialCache = async (src: string) => {
      if (reduceMotion || typeof createImageBitmap !== 'function') return;

      cacheVideo.src = src;
      await new Promise<void>((resolve) => {
        if (cacheVideo.readyState >= 1) {
          resolve();
          return;
        }
        cacheVideo.addEventListener('loadedmetadata', () => resolve(), { once: true });
        cacheVideo.addEventListener('error', () => resolve(), { once: true });
      });

      if (isCancelled || !cacheVideo.duration) return;

      duration = cacheVideo.duration;
      totalFrames = Math.max(25, Math.round(duration * TARGET_FPS));
      cachedFrames = new Array(totalFrames).fill(null);

      const vidW = cacheVideo.videoWidth || 1280;
      const vidH = cacheVideo.videoHeight || 720;
      const isCompact = window.innerWidth < 768;
      const targetW = isCompact ? 480 : 768;
      const targetH = Math.round((vidH / vidW) * targetW);

      const offCanvas = document.createElement('canvas');
      offCanvas.width = targetW;
      offCanvas.height = targetH;
      const offCtx = offCanvas.getContext('2d');
      if (!offCtx) return;

      const endT = Math.max(0.1, duration - FRAME_INTERVAL_SEC);

      for (let i = 0; i < totalFrames; i++) {
        if (isCancelled) break;
        const time = Math.min(endT, i * FRAME_INTERVAL_SEC);

        await new Promise<void>((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            cacheVideo.removeEventListener('seeked', finish);
            resolve();
          };
          const timer = window.setTimeout(finish, 2000);
          cacheVideo.addEventListener('seeked', finish, { once: true });
          cacheVideo.currentTime = time;
        });

        if (isCancelled) break;
        try {
          offCtx.drawImage(cacheVideo, 0, 0, targetW, targetH);
          const bmp = await createImageBitmap(offCanvas);
          if (isCancelled) {
            bmp.close();
            break;
          }
          cachedFrames[i] = bmp;
        } catch {
          // Continue cleanly if a frame fails to capture
        }
      }
    };

    const init = async () => {
      let resolvedSrc = VIDEO_SRC;
      try {
        const res = await fetch(VIDEO_SRC, { credentials: 'include' });
        if (res.ok) {
          const blob = await res.blob();
          if (!isCancelled && blob.size > 0) {
            objectUrl = URL.createObjectURL(blob);
            resolvedSrc = objectUrl;
          }
        }
      } catch {
        // Fallback directly to VIDEO_SRC path
      }

      if (isCancelled) return;

      scrubVideo.src = resolvedSrc;
      scrubVideo.addEventListener(
        'loadeddata',
        () => {
          if (isCancelled) return;
          duration = scrubVideo.duration || 10;
          scrubReady = true;
          const endT = Math.max(0.1, duration - FRAME_INTERVAL_SEC);
          const initialP = reduceMotion ? 0.65 : getScrollProgress();
          scrubVideo.currentTime = Math.min(
            endT,
            Math.round(initialP * endT * TARGET_FPS) * FRAME_INTERVAL_SEC,
          );
        },
        { once: true },
      );

      rafId = window.requestAnimationFrame(tick);
      void startSequentialCache(resolvedSrc);
    };

    void init();

    const onResize = () => {
      resizeCanvas();
      if (!paintFromCache(currentProgress)) {
        paintFromVideo();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      isCancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      scrubVideo.removeEventListener('seeked', onScrubSeeked);
      scrubVideo.src = '';
      cacheVideo.src = '';
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      for (let i = 0; i < cachedFrames.length; i++) {
        cachedFrames[i]?.close();
        cachedFrames[i] = null;
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020202]"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-[0.16]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(2, 2, 2, 0.55) 0%, rgba(2, 2, 2, 0.86) 100%)',
        }}
      />
    </div>
  );
}
