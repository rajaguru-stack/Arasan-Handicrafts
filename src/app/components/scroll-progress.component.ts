import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="fixed top-0 inset-x-0 z-50 h-[3px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        class="h-full w-full origin-left bg-gradient-to-r from-maroon via-gold to-maroon transition-transform duration-75 ease-out"
        [style.transform]="'scaleX(' + progress() + ')'"
      ></div>
    </div>
  `,
})
export class ScrollProgressComponent {
  protected readonly progress = signal(0);

  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      let rafId = 0;
      const update = () => {
        rafId = 0;
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        if (maxScroll <= 0) {
          this.progress.set(0);
          return;
        }
        const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        this.progress.set(ratio);
      };

      const onScroll = () => {
        if (!rafId) rafId = requestAnimationFrame(update);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();

      this.destroyRef.onDestroy(() => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }
}
