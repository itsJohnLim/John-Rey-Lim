import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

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
  backdropTint: [string, string];
  tintAccent: string;
}

const BASE = import.meta.env.BASE_URL;
const MY_SELF_AUDIO_SRC = `${BASE}assets/aistudio/Ben_Ben_Saranggola_Piano_Cover_Tutorial_by_Carlo_Pianister_75a399c9.mp3`;
const MY_SELF_MUSIC_VOLUME = 0.24;

const FILM_FRAMES: FilmFrameMeta[] = [
  {
    id: 1,
    frameLabel: '24',
    subLabel: '24A',
    mood: 'STILL FRAME',
    caption: 'Calm focus before the first sketch hits paper.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/rest_52ca3983.png`,
    backdropTint: ['#e1e4de', '#c6cac3'],
    tintAccent: '#d6d9d2',
  },
  {
    id: 2,
    frameLabel: '25',
    subLabel: '25A',
    mood: 'SIDE GLANCE',
    caption: 'Spotting subtle layout details others miss.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/winkl_91fdc59f.png`,
    backdropTint: ['#dde1dc', '#c2c7c0'],
    tintAccent: '#cfd5cd',
  },
  {
    id: 3,
    frameLabel: '26',
    subLabel: '26A',
    mood: 'WIDE OPEN',
    caption: 'Curious energy when a fresh creative brief arrives.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/yawn1_48a36575.png`,
    backdropTint: ['#dfe3dc', '#c1c6be'],
    tintAccent: '#d8ddd4',
  },
  {
    id: 4,
    frameLabel: '27',
    subLabel: '27A',
    mood: 'PURE JOY',
    caption: 'That moment every page aligns on the final export.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/250',
    imagePath: `${BASE}assets/aistudio/laugh_2533be61.png`,
    backdropTint: ['#e3e2dc', '#c5c4bc'],
    tintAccent: '#dcd9cf',
  },
  {
    id: 5,
    frameLabel: '28',
    subLabel: '28A',
    mood: 'LOCKED IN',
    caption: 'Deep-work mode cleaning datasets & timelines.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/160',
    imagePath: `${BASE}assets/aistudio/angry_86e8b86c.png`,
    backdropTint: ['#dbdfe0', '#bfc4c6'],
    tintAccent: '#cdd3d5',
  },
  {
    id: 6,
    frameLabel: '29',
    subLabel: '29A',
    mood: 'WHISTLE TONE',
    caption: 'Rhythm, pacing, and sound cuts in premiere timelines.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/whistle1_bed35413.png`,
    backdropTint: ['#e0e2df', '#c4c7c3'],
    tintAccent: '#d4d7d2',
  },
  {
    id: 7,
    frameLabel: '30',
    subLabel: '30A',
    mood: 'SERENE CALM',
    caption: 'Stepping back to let clean typography breathe.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/sneeze1_4461082d.png`,
    backdropTint: ['#dfe1dd', '#c3c6c1'],
    tintAccent: '#d2d5cf',
  },
  {
    id: 8,
    frameLabel: '31',
    subLabel: '31A',
    mood: 'QUIET THOUGHT',
    caption: 'From Dumaguete City — crafting visual clarity worldwide.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/100',
    imagePath: `${BASE}assets/aistudio/shy_e736ce40.png`,
    backdropTint: ['#dde0de', '#c1c5c2'],
    tintAccent: '#cfd3d0',
  },
  {
    id: 9,
    frameLabel: '32',
    subLabel: '32A',
    mood: 'RAW EMOTION',
    caption: 'When an unedited rough cut renders before backup.',
    iso: 'ISO 400',
    aperture: 'F/2',
    shutter: '1/125',
    imagePath: `${BASE}assets/aistudio/cry_85dd18eb.png`,
    backdropTint: ['#dae0e2', '#bec5c8'],
    tintAccent: '#cad2d5',
  },
  {
    id: 10,
    frameLabel: '33',
    subLabel: '33A',
    mood: 'DEADPAN',
    caption: 'Zero fluff. Clean deliverables, right on schedule.',
    iso: 'ISO 400',
    aperture: 'F/2.8',
    shutter: '1/200',
    imagePath: `${BASE}assets/aistudio/deadpan_9aed95ee.png`,
    backdropTint: ['#dedfde', '#c2c4c2'],
    tintAccent: '#d0d2d0',
  },
];

const SEG_W = 2.74;
const SEG_H = 2.02;
const SEG_COLS = 28;
const SEG_ROWS = 10;
const INITIAL_INDEX = 2; // Opens centered on frame 03 / 10 (flanked left & right by B&W frames)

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
  const centerX = imgX + imgW * 0.5;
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
  ctx.fillText('JOHNCHROME 400', 44, 24);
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
  const [isZoomed, setIsZoomed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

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
    zoomed: false,
    activeIdx: INITIAL_INDEX,
  });

  useEffect(() => {
    controlRef.current.zoomed = isZoomed;
  }, [isZoomed]);

  const jumpToFrame = (idx: number) => {
    const clamped = Math.max(0, Math.min(FILM_FRAMES.length - 1, idx));
    controlRef.current.targetScroll = clamped * SEG_W;
    setHasInteracted(true);
  };

  // Auto-play Ben&Ben - Saranggola piano cover while MY SELF window is open (no Music On/Off UI)
  useEffect(() => {
    if (!open) return;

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
        const t = Math.min(1, (now - start) / durationMs);
        audio.volume = t * MY_SELF_MUSIC_VOLUME;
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
    setIsZoomed(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (controlRef.current.zoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = Math.min(FILM_FRAMES.length - 1, controlRef.current.activeIdx + 1);
        controlRef.current.targetScroll = next * SEG_W;
        setHasInteracted(true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = Math.max(0, controlRef.current.activeIdx - 1);
        controlRef.current.targetScroll = prev * SEG_W;
        setHasInteracted(true);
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
      if (!controlRef.current.isDragging) return;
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

      // Click without drag: center clicked frame (or toggle zoom if already center)
      if (controlRef.current.dragDistance < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerVec, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const clickedIdx = hits[0].object.userData.frameIndex as number;
          if (clickedIdx === controlRef.current.activeIdx) {
            setIsZoomed((prev) => !prev);
          } else {
            controlRef.current.targetScroll = clickedIdx * SEG_W;
            setIsZoomed(false);
          }
        }
      } else {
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
      const targetCamZ = controlRef.current.zoomed ? baseZ * 0.72 : baseZ;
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
  const formattedCount = `${String(currentFrame.id).padStart(2, '0')} / ${String(
    FILM_FRAMES.length,
  ).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Johnchrome 35mm interactive self portrait strip"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#f6f6f6] text-[#141414] select-none"
    >
      {/* Isolated WebGL canvas host */}
      <div ref={mountRef} className="absolute inset-0 z-0 overflow-hidden" />

      {/* Top HUD Bar */}
      <header className="pointer-events-none relative z-10 flex items-center justify-between px-6 pt-6 sm:px-9 sm:pt-8">
        <div className="pointer-events-auto flex items-baseline gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141414] sm:text-sm">
            JOHNCHROME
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

      {/* Subtle centered caption when zoomed or first-glance hint */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center px-6 text-center">
        {isZoomed ? (
          <p className="max-w-md bg-[#f6f6f6]/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#141414]/75 sm:text-xs">
            {currentFrame.caption}
          </p>
        ) : !hasInteracted ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#141414]/38 sm:text-[11px]">
            Drag, scroll, or click any frame to inspect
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
    </div>
  );
}
