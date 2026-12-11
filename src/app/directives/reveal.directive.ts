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
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective {
  readonly revealDelay = input<number>(0);
  readonly revealThreshold = input<number>(0.1);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const node = this.el.nativeElement;
    node.classList.add('reveal-target');

    afterNextRender(() => {
      node.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);

      if (!isPlatformBrowser(this.platformId)) {
        node.classList.add('is-revealed');
        return;
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
      if (reduced || typeof IntersectionObserver === 'undefined') {
        node.classList.add('is-revealed');
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('is-revealed');
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: this.revealThreshold(), rootMargin: '0px 0px -30px 0px' }
      );

      observer.observe(node);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
