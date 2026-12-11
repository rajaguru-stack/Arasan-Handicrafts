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
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-mandala-decor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #rootEl
      class="pointer-events-none select-none"
      [class.anim-paused]="paused()"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="w-full h-full"
        [class.animate-mandala-slow]="!reverse()"
        [class.animate-mandala-reverse]="reverse()"
      >
        <g [attr.stroke]="strokeHex()" stroke-width="1">
          <circle cx="160" cy="160" r="148" stroke-dasharray="4 6" />
          <circle cx="160" cy="160" r="132" stroke-opacity="0.7" />
          <circle cx="160" cy="160" r="102" stroke-dasharray="2 5" />
          <circle cx="160" cy="160" r="68" stroke-opacity="0.75" />
          <circle cx="160" cy="160" r="30" />

          @for (deg of angles; track deg) {
            <g [attr.transform]="'rotate(' + deg + ' 160 160)'">
              <path d="M160 28 C176 58 176 88 160 112 C144 88 144 58 160 28 Z" />
              <path d="M160 56 L172 80 L160 98 L148 80 Z" stroke-opacity="0.65" />
              <line x1="160" y1="12" x2="160" y2="28" />
              <circle cx="160" cy="16" r="2.3" [attr.fill]="accentHex()" stroke="none" />
            </g>
          }

          <rect x="64" y="64" width="192" height="192" rx="8" stroke-opacity="0.45" />
          <rect
            x="64"
            y="64"
            width="192"
            height="192"
            rx="8"
            transform="rotate(45 160 160)"
            stroke-opacity="0.45"
          />
        </g>
      </svg>
    </div>
  `,
})
export class MandalaDecorComponent {
  readonly tone = input<'gold' | 'maroon' | 'white'>('gold');
  readonly reverse = input<boolean>(false);

  protected readonly angles = [0, 45, 90, 135, 180, 225, 270, 315];
  protected readonly paused = signal(false);

  private readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const node = this.rootEl()?.nativeElement;
      if (!node) return;

      let inView = true;
      const updateState = () => {
        this.paused.set(!inView || document.hidden);
      };

      const observer =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver((entries) => {
              inView = entries.some((e) => e.isIntersecting);
              updateState();
            })
          : null;

      observer?.observe(node);
      document.addEventListener('visibilitychange', updateState);

      this.destroyRef.onDestroy(() => {
        observer?.disconnect();
        document.removeEventListener('visibilitychange', updateState);
      });
    });
  }

  protected strokeHex(): string {
    switch (this.tone()) {
      case 'maroon':
        return '#6B0F1F';
      case 'white':
        return '#FFFFFF';
      default:
        return '#D7AF29';
    }
  }

  protected accentHex(): string {
    return this.tone() === 'maroon' ? '#D7AF29' : '#F37522';
  }
}
