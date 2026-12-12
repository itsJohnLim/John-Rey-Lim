import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface MySelfModalProps {
  open: boolean;
  onClose: () => void;
}

interface FilmFrameMeta {
  id: number;
  frameLabel: string;
  subLabel: string;
  mood: string;
  caption: string;
  iso: string;
  aperture: string;
  shutter: string;
  imagePath: string;
  popupImagePath?: string;
  backdropTint: [string, string];
  tintAccent: string;
  isFullPhoto?: boolean;
  cropBiasY?: number;
}

const BASE = import.meta.env.BASE_URL;
const MY_SELF_AUDIO_SRC = `${BASE}assets/aistudio/Ben_Ben_Saranggola_Piano_Cover_Tutorial_by_Carlo_Pianister_75a399c9.mp3`;
const MY_SELF_CAMERA_SFX = `${BASE}assets/aistudio/irinairinafomicheva-camera-13695_2cfb785e.mp3`;
const MY_SELF_BG_GIF = `${BASE}assets/aistudio/Animate_grass_and_kite_loop_1fbfea13_dae5603e.gif`;
const MY_SELF_MUSIC_VOLUME = 0.24;
const MY_SELF_CAMERA_VOLUME = 0.55;

const FILM_FRAMES: FilmFrameMeta[] = [
  {
    id: 1,
    frameLabel: '24',
    subLabel: '24A',
    mood: 'COMPANY MILESTONE AWARD',
    caption: 'Rockstar award & Certificate of Completion — proud milestone.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/2026-12-09_19_15_29.033_0800_77782636.jpg`,
    backdropTint: ['#e1e4de', '#c6cac3'],
    tintAccent: '#d6d9d2',
    isFullPhoto: true,
  },
  {
    id: 2,
    frameLabel: '25',
    subLabel: '25A',
    mood: 'CHILL AND FOOD',
    caption: 'Good company, comfort food, and relaxed moments off the clock.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/IMG_20260219_191443_954.remini-enhanced_1e9160a1.jpg`,
    popupImagePath: `${BASE}assets/aistudio/8_bb4a29b5.png`,
    backdropTint: ['#dde1dc', '#c2c7c0'],
    tintAccent: '#cfd5cd',
    isFullPhoto: true,
  },
  {
    id: 3,
    frameLabel: '26',
    subLabel: '26A',
    mood: 'TEAM SPIRIT',
    caption: 'Surrounded by great colleagues — shared laughs, growth, and lasting memories.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/QVZoQkZ0YmlXX1IzYTQtNG1wV1JCdUdz.remini-enhanced_b776eeee.jpg`,
    popupImagePath: `${BASE}assets/aistudio/3_19cc33b6.png`,
    backdropTint: ['#dfe3dc', '#c1c6be'],
    tintAccent: '#d8ddd4',
    isFullPhoto: true,
  },
  {
    id: 4,
    frameLabel: '27',
    subLabel: '27A',
    mood: 'HOLIDAY GATHERING',
    caption: 'Festive season smiles with colleagues and the CEO of the company by the tree.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/250',
    imagePath: `${BASE}assets/aistudio/2_2f517765.png`,
    popupImagePath: `${BASE}assets/aistudio/2_b0d38c4a.png`,
    backdropTint: ['#e3e2dc', '#c5c4bc'],
    tintAccent: '#dcd9cf',
    isFullPhoto: true,
    cropBiasY: 0.25,
  },
  {
    id: 5,
    frameLabel: '28',
    subLabel: '28A',
    mood: 'CAFE BREAK',
    caption: 'Slowing down mid-day with good coffee and quiet focus.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/160',
    imagePath: `${BASE}assets/aistudio/4_4bafcbe1.png`,
    backdropTint: ['#dbdfe0', '#bfc4c6'],
    tintAccent: '#cdd3d5',
    isFullPhoto: true,
    cropBiasY: 0.24,
  },
  {
    id: 6,
    frameLabel: '29',
    subLabel: '29A',
    mood: 'LAKESIDE ESCAPE',
    caption: 'Fresh mountain air by the lake — recharging outside the screen.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/5_d6e0722a.png`,
    backdropTint: ['#e0e2df', '#c4c7c3'],
    tintAccent: '#d4d7d2',
    isFullPhoto: true,
    cropBiasY: 0.44,
  },
  {
    id: 7,
    frameLabel: '30',
    subLabel: '30A',
    mood: 'TECH COLLEAGUES',
    caption: 'School days, camaraderie, and unstoppable group energy.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/6_f5a581da.png`,
    popupImagePath: `${BASE}assets/aistudio/6_7680749c.png`,
    backdropTint: ['#dfe1dd', '#c3c6c1'],
    tintAccent: '#d2d5cf',
    isFullPhoto: true,
    cropBiasY: 0.34,
  },
  {
    id: 8,
    frameLabel: '31',
    subLabel: '31A',
    mood: 'DESK MODE',
    caption: 'Late-hour edits, clean timelines, and workstation rituals.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/100',
    imagePath: `${BASE}assets/aistudio/7_1257d3cf.png`,
    backdropTint: ['#dde0de', '#c1c5c2'],
    tintAccent: '#cfd3d0',
    isFullPhoto: true,
    cropBiasY: 0.32,
  },
  {
    id: 9,
    frameLabel: '32',
    subLabel: '32A',
    mood: 'FESTIVE LIGHTS',
    caption: 'December nights glowing in neon magenta and holiday cheer.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/10_eba6861e.png`,
    backdropTint: ['#dae0e2', '#bec5c8'],
    tintAccent: '#cad2d5',
    isFullPhoto: true,
    cropBiasY: 0.24,
  },
  {
    id: 10,
    frameLabel: '33',
    subLabel: '33A',
    mood: 'MOUNTAIN DECK',
    caption: 'Stepping back for perspective above the green canopy.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/200',
    imagePath: `${BASE}assets/aistudio/11_9100d694.png`,
    backdropTint: ['#dedfde', '#c2c4c2'],
    tintAccent: '#d0d2d0',
    isFullPhoto: true,
    cropBiasY: 0.58,
  },
  {
    id: 11,
    frameLabel: '34',
    subLabel: '34A',
    mood: 'DINNER WITH FRIENDS',
    caption: 'Good food, iced tea, and catch-up laughs around the table.',
    iso: 'ISO 400',
    aperture: 'F/2.2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/7_aa999d27.png`,
    backdropTint: ['#dfe0dd', '#c3c5c1'],
    tintAccent: '#d3d5d1',
    isFullPhoto: true,
    cropBiasY: 0.32,
  },
];

const SEG_W = 2.74;
const SEG_H = 2.02;
const SEG_COLS = 28;
const SEG_ROWS = 10;
const INITIAL_INDEX = 0; // Opens centered on frame 01 / 10 COMPANY MILESTONE AWARD

function evalWaveY(wx: number, t: number): number {
  return Math.sin(wx * 0.56 + t * 0.42) * 0.23 + Math.cos(wx * 0.29 - t * 0.22) * 0.08;
}

function evalWaveZ(wx: number, t: number): number {
  return Math.cos(wx * 0.62 + t * 0.36) * 0.52 + Math.sin(wx * 0.28 + t * 0.18) * 0.17;
}

function evalWaveTwist(wx: number, t: number): number {
  return Math.sin(wx * 0.48 + t * 0.34) * 0.16;
}

function createFilmSegmentGeometry(): {
  geometry: THREE.BufferGeometry;
  baseUvs: Float32Array;
} {
  const geom = new THREE.PlaneGeometry(SEG_W, SEG_H, SEG_COLS, SEG_ROWS);
  const uvAttr = geom.attributes.uv as THREE.BufferAttribute;
  const baseUvs = new Float32Array(uvAttr.array.length);
  baseUvs.set(uvAttr.array);
  return { geometry: geom, baseUvs };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function buildFilmSegmentTexture(
  frame: FilmFrameMeta,
  portraitImg: HTMLImageElement | null,
): THREE.CanvasTexture {
  const W = 1024;
  const H = 756;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Dark celluloid film stock base
  const stripGrad = ctx.createLinearGradient(0, 0, W, H);
  stripGrad.addColorStop(0, '#18191b');
  stripGrad.addColorStop(0.5, '#131416');
  stripGrad.addColorStop(1, '#1a1b1e');
  ctx.fillStyle = stripGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle horizontal celluloid sheen streak
  const railSheen = ctx.createLinearGradient(0, 0, 0, H);
  railSheen.addColorStop(0, 'rgba(255,255,255,0.06)');
  railSheen.addColorStop(0.14, 'rgba(255,255,255,0.0)');
  railSheen.addColorStop(0.86, 'rgba(255,255,255,0.0)');
  railSheen.addColorStop(1, 'rgba(255,255,255,0.05)');
  ctx.fillStyle = railSheen;
  ctx.fillRect(0, 0, W, H);

  // Photo aperture window inside segment
  const padX = 18;
  const topRailH = 122;
  const botRailH = 122;
  const imgX = padX;
  const imgY = topRailH;
  const imgW = W - padX * 2;
  const imgH = H - topRailH - botRailH;

  ctx.save();
  ctx.beginPath();
  ctx.rect(imgX, imgY, imgW, imgH);
  ctx.clip();

  const centerX = imgX + imgW * 0.5;

  if (frame.isFullPhoto) {
    ctx.fillStyle = '#181818';
    ctx.fillRect(imgX, imgY, imgW, imgH);

    if (portraitImg && portraitImg.naturalWidth > 0) {
      const photoAspect = portraitImg.naturalWidth / (portraitImg.naturalHeight || 1);
      const apertureAspect = imgW / imgH;

      let drawW: number;
      let drawH: number;
      let drawX: number;
      let drawY: number;

      if (photoAspect > apertureAspect) {
        drawH = imgH;
        drawW = drawH * photoAspect;
        drawX = imgX - (drawW - imgW) * 0.5;
        drawY = imgY;
      } else {
        drawW = imgW;
        drawH = drawW / photoAspect;
        drawX = imgX;
        // Bias crop slightly upper-middle (or custom per photo) so subjects stay framed
        drawY = imgY - (drawH - imgH) * (frame.cropBiasY ?? 0.34);
      }

      ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
    }
  } else {
    // Studio paper backdrop gradient inside frame
    const bgGrad = ctx.createRadialGradient(
      imgX + imgW * 0.5,
      imgY + imgH * 0.44,
      30,
      imgX + imgW * 0.5,
      imgY + imgH * 0.5,
      imgW * 0.72,
    );
    bgGrad.addColorStop(0, frame.backdropTint[0]);
    bgGrad.addColorStop(1, frame.backdropTint[1]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Minimal dark studio crewneck shoulders + neck anchor behind portrait head
    const shoulderTopY = imgY + imgH * 0.78;

    // Neck shadow & tone
    const neckW = 104;
    const neckGrad = ctx.createLinearGradient(0, shoulderTopY - 70, 0, shoulderTopY + 38);
    neckGrad.addColorStop(0, '#c89275');
    neckGrad.addColorStop(0.55, '#dfb096');
    neckGrad.addColorStop(1, '#c38c70');
    ctx.fillStyle = neckGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - neckW * 0.48, shoulderTopY - 62);
    ctx.lineTo(centerX + neckW * 0.48, shoulderTopY - 62);
    ctx.lineTo(centerX + neckW * 0.58, shoulderTopY + 34);
    ctx.lineTo(centerX - neckW * 0.58, shoulderTopY + 34);
    ctx.closePath();
    ctx.fill();

    // Dark crewneck shirt silhouette at bottom of studio frame (matches reference framing)
    const teeGrad = ctx.createLinearGradient(centerX - 240, shoulderTopY, centerX + 240, imgY + imgH);
    teeGrad.addColorStop(0, '#1f2023');
    teeGrad.addColorStop(0.5, '#121315');
    teeGrad.addColorStop(1, '#09090a');
    ctx.fillStyle = teeGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - 285, imgY + imgH + 10);
    ctx.quadraticCurveTo(centerX - 235, shoulderTopY + 8, centerX - 78, shoulderTopY - 6);
    ctx.quadraticCurveTo(centerX, shoulderTopY + 42, centerX + 78, shoulderTopY - 6);
    ctx.quadraticCurveTo(centerX + 235, shoulderTopY + 8, centerX + 285, imgY + imgH + 10);
    ctx.closePath();
    ctx.fill();

    // Crewneck collar rib highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(centerX - 78, shoulderTopY - 4);
    ctx.quadraticCurveTo(centerX, shoulderTopY + 44, centerX + 78, shoulderTopY - 4);
    ctx.stroke();

    // Draw John Rey portrait centered and nicely scaled for 35mm close-up
    if (portraitImg) {
      const targetH = imgH * 0.84;
      const aspect = portraitImg.naturalWidth / (portraitImg.naturalHeight || 1);
      const drawH = targetH;
      const drawW = drawH * aspect;
      const drawX = centerX - drawW * 0.5;
      const drawY = imgY + imgH * 0.04;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.16)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
      ctx.restore();
    }
  }

  // Subtle 35mm optical vignette + matte inner gate shadow
  const vignette = ctx.createRadialGradient(
    centerX,
    imgY + imgH * 0.48,
    imgW * 0.25,
    centerX,
    imgY + imgH * 0.5,
    imgW * 0.65,
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = vignette;
  ctx.fillRect(imgX, imgY, imgW, imgH);

  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 4;
  ctx.strokeRect(imgX + 1, imgY + 1, imgW - 2, imgH - 2);
  ctx.restore();

  // Crisp 35mm film edge typography on top & bottom celluloid rails
  ctx.fillStyle = 'rgba(222, 222, 214, 0.72)';
  ctx.font = '700 18px "ui-monospace", "SFMono-Regular", Menlo, monospace';
  ctx.textBaseline = 'middle';

  // Top rail markings
  ctx.textAlign = 'left';
  ctx.fillText('JOHN MEMORIES 400', 44, 24);
  ctx.textAlign = 'right';
  ctx.fillText('HC-36', W - 44, 24);

  // Bottom rail frame counter markings
  const botTextY = H - 24;
  ctx.textAlign = 'left';
  ctx.fillText(frame.frameLabel, 56, botTextY);

  // Small crisp triangle arrow next to frame number
  const arrowX = 278;
  ctx.beginPath();
  ctx.moveTo(arrowX, botTextY - 6);
  ctx.lineTo(arrowX + 11, botTextY);
  ctx.lineTo(arrowX, botTextY + 6);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillText(frame.subLabel, W * 0.48, botTextY);

  ctx.beginPath();
  const arrowX2 = W * 0.66;
  ctx.moveTo(arrowX2, botTextY - 6);
  ctx.lineTo(arrowX2 + 11, botTextY);
  ctx.lineTo(arrowX2, botTextY + 6);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(222, 222, 214, 0.42)';
  ctx.fillText('36', W - 56, botTextY);

  // Stamp real transparent sprocket perforations along top & bottom rails
  const perfCount = 8;
  const perfW = 58;
  const perfH = 54;
  const perfRadius = 11;
  const stepX = W / perfCount;
  const topPerfY = 48;
  const botPerfY = H - 48 - perfH;

  for (let p = 0; p < perfCount; p++) {
    const px = stepX * p + (stepX - perfW) / 2;

    // Slight stamped rim bevel around each perforation before punching alpha=0
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    drawRoundedRectPath(ctx, px - 1, topPerfY - 1, perfW + 2, perfH + 2, perfRadius);
    ctx.stroke();
    drawRoundedRectPath(ctx, px - 1, botPerfY - 1, perfW + 2, perfH + 2, perfRadius);
    ctx.stroke();

    // Punch transparent cutout (alphaTest discards < 0.45 in WebGL)
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    drawRoundedRectPath(ctx, px, topPerfY, perfW, perfH, perfRadius);
    ctx.fill();
    drawRoundedRectPath(ctx, px, botPerfY, perfW, perfH, perfRadius);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function MySelfModal({ open, onClose }: MySelfModalProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(INITIAL_INDEX);
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [flashKey, setFlashKey] = useState(0);

  const shutterAudioRef = useRef<HTMLAudioElement | null>(null);

  // Mutable controls bridged cleanly to Three.js render loop
  const controlRef = useRef({
    targetScroll: INITIAL_INDEX * SEG_W,
    currentScroll: INITIAL_INDEX * SEG_W,
    isDragging: false,
    dragDistance: 0,
    lastPointerX: 0,
    lastStepMs: 0,
    pointerNdcX: 0,
    pointerNdcY: 0,
    inspected: null as number | null,
    activeIdx: INITIAL_INDEX,
  });

  const playCameraShutter = () => {
    setFlashKey((k) => k + 1);
    const sfx = shutterAudioRef.current;
    if (!sfx) return;
    sfx.currentTime = 0;
    void sfx.play().catch(() => {});
  };

  useEffect(() => {
    controlRef.current.inspected = inspectedIndex;
  }, [inspectedIndex]);

  const jumpToFrame = (idx: number) => {
    const clamped = Math.max(0, Math.min(FILM_FRAMES.length - 1, idx));
    controlRef.current.targetScroll = clamped * SEG_W;
    setHasInteracted(true);
    if (controlRef.current.inspected !== null && clamped !== controlRef.current.inspected) {
      playCameraShutter();
      setInspectedIndex(clamped);
    }
  };

  // Preload camera shutter SFX & auto-play Ben&Ben - Saranggola piano cover while MY SELF window is open
  useEffect(() => {
    if (!open) return;

    const shutter = new Audio(MY_SELF_CAMERA_SFX);
    shutter.preload = 'auto';
    shutter.volume = MY_SELF_CAMERA_VOLUME;
    shutterAudioRef.current = shutter;

    const audio = new Audio(MY_SELF_AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    let fadeRaf = 0;
    let cleanedUp = false;
    let resumeOnGesture: (() => void) | null = null;

    const fadeIn = () => {
      const start = performance.now();
      const durationMs = 900;
      const step = (now: number) => {
        if (cleanedUp) return;
        const t = Math.max(0, Math.min(1, (now - start) / durationMs));
        audio.volume = Math.max(0, Math.min(1, t * MY_SELF_MUSIC_VOLUME));
        if (t < 1) {
          fadeRaf = window.requestAnimationFrame(step);
        }
      };
      fadeRaf = window.requestAnimationFrame(step);
    };

    const startPlayback = async () => {
      try {
        await audio.play();
        if (!cleanedUp) fadeIn();
      } catch {
        if (cleanedUp) return;
        resumeOnGesture = () => {
          if (cleanedUp) return;
          void audio.play().then(fadeIn).catch(() => {});
        };
        window.addEventListener('pointerdown', resumeOnGesture, { once: true, passive: true });
      }
    };

    void startPlayback();

    return () => {
      cleanedUp = true;
      if (fadeRaf) window.cancelAnimationFrame(fadeRaf);
      if (resumeOnGesture) {
        window.removeEventListener('pointerdown', resumeOnGesture);
      }
      audio.pause();
      audio.src = '';
      shutter.pause();
      shutter.src = '';
      if (shutterAudioRef.current === shutter) {
        shutterAudioRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Reset focus cleanly when re-opening
    controlRef.current.targetScroll = INITIAL_INDEX * SEG_W;
    controlRef.current.currentScroll = INITIAL_INDEX * SEG_W;
    controlRef.current.activeIdx = INITIAL_INDEX;
    setActiveIndex(INITIAL_INDEX);
    setInspectedIndex(null);
    setFlashKey(0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (controlRef.current.inspected !== null) {
          setInspectedIndex(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const current =
          controlRef.current.inspected !== null
            ? controlRef.current.inspected
            : controlRef.current.activeIdx;
        const next = Math.min(FILM_FRAMES.length - 1, current + 1);
        controlRef.current.targetScroll = next * SEG_W;
        setHasInteracted(true);
        if (controlRef.current.inspected !== null && next !== controlRef.current.inspected) {
          playCameraShutter();
          setInspectedIndex(next);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const current =
          controlRef.current.inspected !== null
            ? controlRef.current.inspected
            : controlRef.current.activeIdx;
        const prev = Math.max(0, current - 1);
        controlRef.current.targetScroll = prev * SEG_W;
        setHasInteracted(true);
        if (controlRef.current.inspected !== null && prev !== controlRef.current.inspected) {
          playCameraShutter();
          setInspectedIndex(prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.04, 5.55);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);

    // Software WebGL guard required by skill
    const gl = renderer.getContext();
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const glRendererName = debugExt
      ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      glRendererName,
    );

    const maxAnisotropy = isSoftwareGl
      ? 1
      : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // PMREM environment for realistic celluloid specular highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Soft studio lighting rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.85);
    keyLight.position.set(2.2, 4.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.9);
    rimLight.position.set(-4.0, -2.5, 4.2);
    scene.add(rimLight);

    // Build 10 seamlessly adjoining ribbon segment meshes
    const filmGroup = new THREE.Group();
    scene.add(filmGroup);

    interface SegmentItem {
      index: number;
      mesh: THREE.Mesh;
      geometry: THREE.BufferGeometry;
      material: THREE.MeshPhysicalMaterial;
      texture: THREE.CanvasTexture;
      colorUniform: { value: number };
    }

    const segments: SegmentItem[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    let disposed = false;

    for (let i = 0; i < FILM_FRAMES.length; i++) {
      const frame = FILM_FRAMES[i];
      const { geometry } = createFilmSegmentGeometry();
      const initialTex = buildFilmSegmentTexture(frame, null);
      initialTex.anisotropy = maxAnisotropy;

      const colorUniform = { value: i === INITIAL_INDEX ? 1 : 0 };

      const material = new THREE.MeshPhysicalMaterial({
        map: initialTex,
        alphaTest: 0.45,
        side: THREE.DoubleSide,
        roughness: 0.36,
        metalness: 0.06,
        clearcoat: 0.42,
        clearcoatRoughness: 0.28,
        envMapIntensity: 0.78,
      });

      material.customProgramCacheKey = () => 'johnchrome-film-bw-color-v1';
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uColorMix = colorUniform;
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            '#include <common>\nuniform float uColorMix;',
          )
          .replace(
            '#include <map_fragment>',
            `#ifdef USE_MAP
              vec4 sampledDiffuseColor = texture2D( map, vMapUv );
              float luma = dot( sampledDiffuseColor.rgb, vec3( 0.299, 0.587, 0.114 ) );
              float bw = clamp( ( luma - 0.5 ) * 1.12 + 0.5, 0.0, 1.0 );
              sampledDiffuseColor.rgb = mix( vec3( bw ), sampledDiffuseColor.rgb, uColorMix );
              diffuseColor *= sampledDiffuseColor;
            #endif`,
          );
      };

      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      mesh.userData.frameIndex = i;
      filmGroup.add(mesh);
      clickableMeshes.push(mesh);

      segments.push({
        index: i,
        mesh,
        geometry,
        material,
        texture: initialTex,
        colorUniform,
      });

      // Async portrait load & re-composite crisp frame texture
      void loadImage(frame.imagePath).then((img) => {
        if (disposed || !img) return;
        const freshTex = buildFilmSegmentTexture(frame, img);
        freshTex.anisotropy = maxAnisotropy;
        const prevTex = segments[i].texture;
        segments[i].texture = freshTex;
        segments[i].material.map = freshTex;
        segments[i].material.needsUpdate = true;
        prevTex.dispose();
      });
    }

    // Pre-allocated raycaster & vectors outside render loop
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();

    const minScroll = -0.25 * SEG_W;
    const maxScroll = (FILM_FRAMES.length - 0.75) * SEG_W;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      controlRef.current.pointerNdcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      controlRef.current.pointerNdcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      controlRef.current.isDragging = true;
      controlRef.current.dragDistance = 0;
      controlRef.current.lastPointerX = e.clientX;
      updateNdc(e.clientX, e.clientY);
      renderer.domElement.style.cursor = 'grabbing';
      setHasInteracted(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      updateNdc(e.clientX, e.clientY);
      if (!controlRef.current.isDragging) {
        if (controlRef.current.inspected === null) {
          const rect = renderer.domElement.getBoundingClientRect();
          pointerVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointerVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerVec, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
        }
        return;
      }
      const dx = e.clientX - controlRef.current.lastPointerX;
      controlRef.current.lastPointerX = e.clientX;
      controlRef.current.dragDistance += Math.abs(dx);
      const next = controlRef.current.targetScroll - dx * 0.0082;
      controlRef.current.targetScroll = THREE.MathUtils.clamp(next, minScroll, maxScroll);
      controlRef.current.lastStepMs = performance.now();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!controlRef.current.isDragging) return;
      controlRef.current.isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      // Click without drag: center clicked frame and open original image pop-up immediately
      if (controlRef.current.inspected === null && controlRef.current.dragDistance < 12) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerVec, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const clickedIdx = hits[0].object.userData.frameIndex as number;
          controlRef.current.targetScroll = clickedIdx * SEG_W;
          playCameraShutter();
          setInspectedIndex(clickedIdx);
        }
      } else if (controlRef.current.dragDistance >= 12) {
        // Gentle snap toward nearest frame after drag release
        const snappedIdx = Math.max(
          0,
          Math.min(
            FILM_FRAMES.length - 1,
            Math.round(controlRef.current.targetScroll / SEG_W),
          ),
        );
        controlRef.current.targetScroll = snappedIdx * SEG_W;
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const next = controlRef.current.targetScroll + delta * 0.0055;
      controlRef.current.targetScroll = THREE.MathUtils.clamp(next, minScroll, maxScroll);
      controlRef.current.lastStepMs = performance.now();
      setHasInteracted(true);
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!mountRef.current || disposed) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Paced software-WebGL-safe loop
    let animId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (!isSoftwareGl) {
        animId = requestAnimationFrame(cb);
        return;
      }
      const gl2 = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl2.fenceSync === 'function') {
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const poll = () => {
            if (disposed) return;
            const status = gl2.clientWaitSync(sync, 0, 0);
            if (status === gl2.TIMEOUT_EXPIRED) {
              setTimeout(poll, 1);
            } else {
              gl2.deleteSync(sync);
              animId = requestAnimationFrame(cb);
            }
          };
          poll();
          return;
        }
      }
      animId = requestAnimationFrame(cb);
    }

    const animate = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Soft idle snap after wheel settles
      if (
        !controlRef.current.isDragging &&
        now - controlRef.current.lastStepMs > 260 &&
        controlRef.current.lastStepMs > 0
      ) {
        const snappedIdx = Math.max(
          0,
          Math.min(
            FILM_FRAMES.length - 1,
            Math.round(controlRef.current.targetScroll / SEG_W),
          ),
        );
        controlRef.current.targetScroll = THREE.MathUtils.lerp(
          controlRef.current.targetScroll,
          snappedIdx * SEG_W,
          Math.min(1, dt * 6),
        );
      }

      // Smooth damped strip glide
      controlRef.current.currentScroll = THREE.MathUtils.damp(
        controlRef.current.currentScroll,
        controlRef.current.targetScroll,
        7.5,
        dt,
      );

      // Update active frame index when crossing nearest boundary
      const nearestIdx = Math.max(
        0,
        Math.min(
          FILM_FRAMES.length - 1,
          Math.round(controlRef.current.currentScroll / SEG_W),
        ),
      );
      if (nearestIdx !== controlRef.current.activeIdx) {
        controlRef.current.activeIdx = nearestIdx;
        setActiveIndex(nearestIdx);
      }

      // Responsive camera framing (adjust slightly for narrow portrait mobile screens)
      const aspect = camera.aspect || 1.6;
      const baseZ = aspect < 1 ? 7.6 : aspect < 1.3 ? 6.2 : 5.45;
      const targetCamZ = baseZ;
      const targetCamX = controlRef.current.pointerNdcX * 0.22;
      const targetCamY = 0.04 + controlRef.current.pointerNdcY * 0.12;

      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 5.5, dt);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
      camera.lookAt(0, 0, 0);

      // Deform all 10 film segments smoothly along one continuous world-space wave
      const scroll = controlRef.current.currentScroll;
      const eps = 0.02;

      for (let s = 0; s < segments.length; s++) {
        const seg = segments[s];
        const segCenterX = seg.index * SEG_W - scroll;

        // Smoothly highlight center frame in full color, flanking frames monochrome
        const distFrames = Math.abs(segCenterX) / SEG_W;
        const targetColor = 1.0 - THREE.MathUtils.smoothstep(distFrames, 0.2, 0.72);
        seg.colorUniform.value = THREE.MathUtils.damp(
          seg.colorUniform.value,
          targetColor,
          8,
          dt,
        );

        const pos = seg.geometry.attributes.position as THREE.BufferAttribute;
        const norm = seg.geometry.attributes.normal as THREE.BufferAttribute;

        const vertsX = SEG_COLS + 1;
        const vertsY = SEG_ROWS + 1;

        for (let row = 0; row < vertsY; row++) {
          const ly = (0.5 - row / SEG_ROWS) * SEG_H;
          for (let col = 0; col < vertsX; col++) {
            const idx = row * vertsX + col;
            const lx = (col / SEG_COLS - 0.5) * SEG_W;
            const wx = segCenterX + lx;

            const cy = evalWaveY(wx, elapsed);
            const cz = evalWaveZ(wx, elapsed);
            const twist = evalWaveTwist(wx, elapsed);

            // Tangent vector dP/dx along ribbon spine
            const dydx = (evalWaveY(wx + eps, elapsed) - evalWaveY(wx - eps, elapsed)) / (2 * eps);
            const dzdx = (evalWaveZ(wx + eps, elapsed) - evalWaveZ(wx - eps, elapsed)) / (2 * eps);

            const tLen = Math.hypot(1, dydx, dzdx) || 1;
            const tx = 1 / tLen;
            const ty = dydx / tLen;
            const tz = dzdx / tLen;

            // Cross-strip up vector with gentle sinusoidal roll
            const vx = 0;
            const vy = Math.cos(twist);
            const vz = Math.sin(twist);

            // Position vertex seamlessly in strip space
            pos.setXYZ(idx, wx + vx * ly, cy + vy * ly, cz + vz * ly);

            // Normal = normalize(T x V)
            let nx = ty * vz - tz * vy;
            let ny = tz * vx - tx * vz;
            let nz = tx * vy - ty * vx;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            nx /= nLen;
            ny /= nLen;
            nz /= nLen;
            norm.setXYZ(idx, nx, ny, nz);
          }
        }

        pos.needsUpdate = true;
        norm.needsUpdate = true;
        seg.geometry.computeBoundingSphere();
        seg.geometry.computeBoundingBox();
      }

      renderer.render(scene, camera);
      afterDraw(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);

      for (const seg of segments) {
        seg.geometry.dispose();
        seg.texture.dispose();
        seg.material.dispose();
      }
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [open]);

  if (!open) return null;

  const currentFrame = FILM_FRAMES[activeIndex] ?? FILM_FRAMES[0];
  const inspectedFrame =
    inspectedIndex !== null ? FILM_FRAMES[inspectedIndex] ?? null : null;
  const formattedCount = `${String(currentFrame.id).padStart(2, '0')} / ${String(
    FILM_FRAMES.length,
  ).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="John Memories 35mm interactive photo strip"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#eef0ec] text-[#141414] select-none"
    >
      {/* Animated kite & meadow GIF background at reduced brightness */}
      <img
        src={MY_SELF_BG_GIF}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-[0.42] brightness-[0.65] saturate-[0.88]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#f3f4f1]/62 via-[#e7ebe6]/25 to-[#f3f4f1]/72"
      />

      {/* Isolated WebGL canvas host */}
      <div ref={mountRef} className="absolute inset-0 z-[1] overflow-hidden" />

      {/* Top HUD Bar */}
      <header className="pointer-events-none relative z-10 flex items-center justify-between px-6 pt-6 sm:px-9 sm:pt-8">
        <div className="pointer-events-auto flex items-baseline gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141414] sm:text-sm">
            JOHN MEMORIES
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/45 sm:inline">
            MY SELF · 35MM ROLL
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close window"
          className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#141414] text-white transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      </header>

      {/* First-glance interaction hint */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center px-6 text-center">
        {!hasInteracted && inspectedIndex === null ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#141414]/42 sm:text-[11px]">
            Drag, scroll, or click any frame to open
          </p>
        ) : null}
      </div>

      {/* Bottom Readout Bar matching Holmchrome HUD */}
      <footer className="pointer-events-none relative z-10 flex items-center justify-between gap-4 px-6 pb-6 sm:px-9 sm:pb-8">
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/85 sm:text-xs">
            {formattedCount} · {currentFrame.mood}
          </span>
        </div>

        {/* Subtle tactile prev/next stepper on mobile/desktop */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => jumpToFrame(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous film frame"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-[#f6f6f6] text-[#141414] transition-opacity hover:border-[#141414]/45 disabled:cursor-default disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => jumpToFrame(activeIndex + 1)}
            disabled={activeIndex === FILM_FRAMES.length - 1}
            aria-label="Next film frame"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-[#f6f6f6] text-[#141414] transition-opacity hover:border-[#141414]/45 disabled:cursor-default disabled:opacity-25"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="pointer-events-auto font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/80 sm:text-xs">
          {currentFrame.iso} · {currentFrame.aperture} · {currentFrame.shutter}
        </div>
      </footer>

      {/* Centered Original Photo Pop-up with Side Caption (Holmchrome reference inspect view) */}
      <AnimatePresence>
        {inspectedFrame && (
          <motion.div
            key="film-inspect-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setInspectedIndex(null)}
            className="fixed inset-0 z-30 flex items-center justify-center bg-[#f6f6f6]/96 p-5 sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-7xl grid-cols-1 items-center gap-6 md:grid-cols-[220px_minmax(0,1fr)_220px] md:gap-8 lg:grid-cols-[290px_minmax(0,1fr)_290px]"
            >
              {/* Balanced left spacer on desktop so image stays dead-center */}
              <div className="hidden md:block" aria-hidden="true" />

              {/* Centered Original Uncropped Image */}
              <div className="mx-auto flex max-h-[65vh] w-full max-w-2xl items-center justify-center overflow-hidden bg-[#141414] shadow-[0_24px_60px_rgba(0,0,0,0.16)] md:max-h-[76vh]">
                {inspectedFrame.isFullPhoto ? (
                  <img
                    src={inspectedFrame.popupImagePath ?? inspectedFrame.imagePath}
                    alt={inspectedFrame.mood}
                    className="max-h-[65vh] w-full object-contain md:max-h-[76vh]"
                  />
                ) : (
                  <div
                    className="flex aspect-[4/3] w-full items-center justify-center p-6"
                    style={{
                      background: `radial-gradient(circle at 50% 44%, ${inspectedFrame.backdropTint[0]} 0%, ${inspectedFrame.backdropTint[1]} 100%)`,
                    }}
                  >
                    <img
                      src={inspectedFrame.popupImagePath ?? inspectedFrame.imagePath}
                      alt={inspectedFrame.mood}
                      className="max-h-[56vh] w-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.18)]"
                    />
                  </div>
                )}
              </div>

              {/* Caption Panel on the Side */}
              <aside className="flex w-full shrink-0 flex-col justify-between gap-6 border-t border-[#141414]/14 pt-5 md:h-full md:max-h-[76vh] md:border-t-0 md:border-l md:pt-1 md:pl-7">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/55">
                      {String(inspectedFrame.id).padStart(2, '0')} /{' '}
                      {String(FILM_FRAMES.length).padStart(2, '0')} · FRAME{' '}
                      {inspectedFrame.frameLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => setInspectedIndex(null)}
                      aria-label="Back to film strip"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#141414]/20 text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold uppercase leading-tight tracking-[0.06em] text-[#141414] sm:text-xl">
                    {inspectedFrame.mood}
                  </h3>

                  <p className="text-sm font-normal leading-relaxed text-[#141414]/75">
                    {inspectedFrame.caption}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="border-t border-[#141414]/12 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#141414]/65">
                    {inspectedFrame.iso} · {inspectedFrame.aperture} · {inspectedFrame.shutter}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setInspectedIndex(null)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#141414] transition-opacity hover:opacity-65"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Go Back</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => jumpToFrame((inspectedIndex ?? 0) - 1)}
                        disabled={(inspectedIndex ?? 0) === 0}
                        aria-label="Previous original frame"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#141414]/20 text-[#141414] transition-opacity hover:border-[#141414]/60 disabled:cursor-default disabled:opacity-25"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpToFrame((inspectedIndex ?? 0) + 1)}
                        disabled={(inspectedIndex ?? 0) === FILM_FRAMES.length - 1}
                        aria-label="Next original frame"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#141414]/20 text-[#141414] transition-opacity hover:border-[#141414]/60 disabled:cursor-default disabled:opacity-25"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </aside>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera shutter flash burst on clicking/opening full view */}
      {flashKey > 0 && (
        <motion.div
          key={`camera-flash-${flashKey}`}
          aria-hidden="true"
          initial={{ opacity: 0.94 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,1)_0%,rgba(255,253,246,0.92)_48%,rgba(244,246,242,0.72)_100%)]"
        />
      )}
    </div>
  );
}
