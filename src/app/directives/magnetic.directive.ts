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
  selector: '[appMagnetic]',
  standalone: true,
})
export class MagneticDirective {
  readonly magneticStrength = input<number>(0.2);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
      const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
      if (reduced || !finePointer) return;

      const node = this.el.nativeElement;
      node.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';

      const onMove = (e: PointerEvent) => {
        const rect = node.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * this.magneticStrength();
        const dy = (e.clientY - (rect.top + rect.height / 2)) * this.magneticStrength();
        const clampedX = Math.max(-7, Math.min(7, dx));
        const clampedY = Math.max(-6, Math.min(6, dy));
        node.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
      };

      const onLeave = () => {
        node.style.transform = 'translate3d(0, 0, 0)';
      };

      node.addEventListener('pointermove', onMove, { passive: true });
      node.addEventListener('pointerleave', onLeave, { passive: true });

      this.destroyRef.onDestroy(() => {
        node.removeEventListener('pointermove', onMove);
        node.removeEventListener('pointerleave', onLeave);
      });
    });
  }
}
