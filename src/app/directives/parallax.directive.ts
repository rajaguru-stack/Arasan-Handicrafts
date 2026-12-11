import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective {
  readonly parallaxSpeed = input<number>(0.12);
  readonly parallaxMinWidth = input<number>(0);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const node = this.el.nativeElement;
      let isVisible = true;
      let rafId = 0;

      const update = () => {
        rafId = 0;
        if (!isVisible || document.hidden) return;
        if (window.innerWidth < this.parallaxMinWidth()) {
          node.style.transform = '';
          return;
        }
        const rect = node.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - window.innerHeight * 0.5;
        const shift = Math.max(-44, Math.min(44, -centerOffset * this.parallaxSpeed()));
        node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      };

      const schedule = () => {
        if (!rafId && isVisible && !document.hidden) {
          rafId = requestAnimationFrame(update);
        }
      };

      const observer =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver((entries) => {
              isVisible = entries.some((e) => e.isIntersecting);
              if (isVisible) schedule();
            })
          : null;

      observer?.observe(node);
      window.addEventListener('scroll', schedule, { passive: true });
      document.addEventListener('visibilitychange', schedule);
      schedule();

      this.destroyRef.onDestroy(() => {
        if (rafId) cancelAnimationFrame(rafId);
        observer?.disconnect();
        window.removeEventListener('scroll', schedule);
        document.removeEventListener('visibilitychange', schedule);
      });
    });
  }
}
