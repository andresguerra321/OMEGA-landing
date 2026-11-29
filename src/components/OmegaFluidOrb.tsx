import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { OMEGA_VECTOR_PATH } from './OmegaSculptedOrb';

export interface OmegaFluidOrbProps {
  className?: string;
}

interface WaveLayer {
  readonly baseRadiusRatio: number;
  readonly lineWidth: number;
  readonly stroke: string;
  readonly shadowBlur: number;
  readonly shadowColor: string;
  readonly speed: number;
  readonly phaseOffset: number;
  readonly bottomFocus: number;
  readonly ampPrimary: number;
  readonly ampSecondary: number;
}

const WAVE_LAYERS: readonly WaveLayer[] = [
  {
    baseRadiusRatio: 0.365,
    lineWidth: 2.2,
    stroke: 'rgba(29, 78, 216, 0.45)',
    shadowBlur: 18,
    shadowColor: 'rgba(47, 111, 237, 0.45)',
    speed: 0.75,
    phaseOffset: 0.6,
    bottomFocus: 1.15,
    ampPrimary: 0.032,
    ampSecondary: 0.018,
  },
  {
    baseRadiusRatio: 0.365,
    lineWidth: 2.6,
    stroke: 'rgba(47, 111, 237, 0.72)',
    shadowBlur: 22,
    shadowColor: 'rgba(47, 111, 237, 0.65)',
    speed: -1.05,
    phaseOffset: 2.1,
    bottomFocus: 1.0,
    ampPrimary: 0.026,
    ampSecondary: 0.016,
  },
  {
    baseRadiusRatio: 0.365,
    lineWidth: 3.4,
    stroke: 'rgba(96, 165, 250, 0.96)',
    shadowBlur: 20,
    shadowColor: 'rgba(59, 130, 246, 0.85)',
    speed: 1.3,
    phaseOffset: 4.0,
    bottomFocus: 1.35,
    ampPrimary: 0.024,
    ampSecondary: 0.014,
  },
  {
    baseRadiusRatio: 0.365,
    lineWidth: 1.4,
    stroke: 'rgba(191, 219, 254, 0.88)',
    shadowBlur: 10,
    shadowColor: 'rgba(147, 197, 253, 0.7)',
    speed: 1.3,
    phaseOffset: 4.0,
    bottomFocus: 1.35,
    ampPrimary: 0.024,
    ampSecondary: 0.014,
  },
];

/**
 * Orbe fluido animado de OMEGA: múltiples anillos armónicos en azul rey (#2F6FED / #60A5FA)
 * sobre Canvas 2D de alta densidad con emblema Ω central y pausa automática fuera de pantalla.
 */
export function OmegaFluidOrb({ className = '' }: OmegaFluidOrbProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const visibleRef = useRef<boolean>(true);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = container.clientWidth || 420;
    let height = container.clientHeight || 420;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || 420;
      height = container.clientHeight || 420;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visibleRef.current = Boolean(entries[0]?.isIntersecting);
            },
            { threshold: 0.05 },
          )
        : null;
    observer?.observe(container);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resize())
        : null;
    resizeObserver?.observe(container);

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const size = Math.min(width, height);
      const baseR = size * 0.365;

      // Núcleo obsidiana con luz azul rey contenida
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy + baseR * 0.2,
        baseR * 0.1,
        cx,
        cy,
        baseR * 1.18,
      );
      coreGrad.addColorStop(0, 'rgba(29, 78, 216, 0.14)');
      coreGrad.addColorStop(0.58, 'rgba(10, 16, 32, 0.45)');
      coreGrad.addColorStop(1, 'rgba(6, 8, 15, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.18, 0, Math.PI * 2);
      ctx.fill();

      const steps = 160;

      for (const layer of WAVE_LAYERS) {
        const rBase = size * layer.baseRadiusRatio;
        const t = timeSec * layer.speed + layer.phaseOffset;

        ctx.save();
        ctx.beginPath();
        ctx.lineWidth = layer.lineWidth;
        ctx.strokeStyle = layer.stroke;
        ctx.shadowBlur = layer.shadowBlur;
        ctx.shadowColor = layer.shadowColor;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        for (let i = 0; i <= steps; i += 1) {
          const theta = (i / steps) * Math.PI * 2;
          // Concentrar suavemente la ondulación en la mitad inferior como la referencia
          const bottomWeight =
            0.32 + 0.68 * Math.pow(Math.max(0, (Math.sin(theta) + 1) * 0.5), layer.bottomFocus);

          const wave1 = Math.sin(theta * 3 + t) * rBase * layer.ampPrimary;
          const wave2 = Math.cos(theta * 5 - t * 1.25) * rBase * layer.ampSecondary;
          const wave3 = Math.sin(theta * 2 + t * 0.7) * rBase * 0.01;
          const r = rBase + (wave1 + wave2 + wave3) * bottomWeight;

          const px = cx + Math.cos(theta) * r;
          const py = cy + Math.sin(theta) * r;
          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }

        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
    };

    if (reducedMotion) {
      drawFrame(1.4);
      return () => {
        observer?.disconnect();
        resizeObserver?.disconnect();
      };
    }

    const start = performance.now();
    const loop = (now: number) => {
      if (visibleRef.current) {
        drawFrame((now - start) / 1000);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Eclipse OMEGA"
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="w-full h-full block"
      />

      {/* Emblema Ω centrado en el núcleo del orbe */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        fill="none"
        className="omega-glyph-float pointer-events-none absolute w-[24%] h-[24%] drop-shadow-[0_0_24px_rgba(47,111,237,0.55)]"
      >
        <path d={OMEGA_VECTOR_PATH} fill="#F8FAFC" fillOpacity="0.94" />
      </svg>
    </div>
  );
}
