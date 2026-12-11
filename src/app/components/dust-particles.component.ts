import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';

interface DustMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  alpha: number;
  color: string;
}

/**
 * Subtle gold & orange dust motes drifting gently upward in the Hero.
 * Pauses automatically when off-screen, tab hidden, or reduced-motion.
 */
@Component({
  selector: 'app-dust-particles',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas
      #canvasEl
      class="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    ></canvas>
  `,
})
export class DustParticlesComponent {
  readonly count = input<number>(18);

  private readonly canvasEl = viewChild<ElementRef<HTMLCanvasElement>>('canvasEl');
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const canvas = this.canvasEl()?.nativeElement;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = 0;
      let height = 0;
      let inView = true;
      let rafId = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();

      const motes: DustMote[] = Array.from({ length: Math.min(20, Math.max(1, this.count())) }, (_, i) => ({
        x: Math.random() * (width || 800),
        y: Math.random() * (height || 520),
        r: 1.3 + Math.random() * 2.1,
        vy: 0.22 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.35,
        color: i % 4 === 0 ? '243, 117, 34' : '215, 175, 41',
      }));

      const tick = (time: number) => {
        rafId = 0;
        if (!inView || document.hidden) return;

        ctx.clearRect(0, 0, width, height);
        for (const m of motes) {
          m.y -= m.vy;
          m.x += Math.sin(time * 0.001 + m.phase) * 0.18;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${m.color}, ${m.alpha})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(tick);
      };

      const start = () => {
        if (!rafId && inView && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        }
      };

      const stop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const observer =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver((entries) => {
              inView = entries.some((e) => e.isIntersecting);
              if (inView && !document.hidden) start();
              else stop();
            })
          : null;

      observer?.observe(canvas);
      const onVisibility = () => {
        if (document.hidden) stop();
        else start();
      };

      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      start();

      this.destroyRef.onDestroy(() => {
        stop();
        observer?.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisibility);
      });
    });
  }
}
