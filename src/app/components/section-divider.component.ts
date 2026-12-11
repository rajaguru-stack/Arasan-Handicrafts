import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

/**
 * Scalloped, tasselled royal umbrella-fringe SVG divider.
 * Uses the maroon / gold / cream / ivory palette.
 */
@Component({
  selector: 'app-section-divider',
  standalone: true,
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .tassel-item {
        opacity: 0;
        transform: translateY(-3px);
        transition: opacity 420ms ease, transform 420ms ease;
      }
      .is-revealed .tassel-1 {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 80ms;
      }
      .is-revealed .tassel-2 {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 200ms;
      }
      .is-revealed .tassel-3 {
        opacity: 1;
        transform: translateY(0);
        transition-delay: 320ms;
      }
      @media (prefers-reduced-motion: reduce) {
        .tassel-item {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `,
  ],
  template: `
    <div
      appReveal
      class="w-full overflow-hidden leading-none select-none pointer-events-none"
      [class.rotate-180]="flip()"
      aria-hidden="true"
    >
      <svg
        class="w-full h-6 sm:h-7 block"
        viewBox="0 0 1200 30"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern [attr.id]="patternId()" width="48" height="30" patternUnits="userSpaceOnUse">
            <path
              d="M0 0 H48 V8 C40 16 32 16 24 8 C16 16 8 16 0 8 Z"
              [attr.fill]="bandHex()"
            />
            <path
              d="M0 8 C8 16 16 16 24 8 C32 16 40 16 48 8"
              fill="none"
              [attr.stroke]="fringeHex()"
              stroke-width="1.6"
            />
            <g class="tassel-item tassel-1">
              <line x1="12" y1="12" x2="12" y2="23" [attr.stroke]="fringeHex()" stroke-width="1.3" />
              <circle cx="12" cy="25" r="2.2" [attr.fill]="fringeHex()" />
            </g>
            <g class="tassel-item tassel-2">
              <line x1="24" y1="9" x2="24" y2="20" [attr.stroke]="accentHex()" stroke-width="1.3" />
              <circle cx="24" cy="22" r="2.1" [attr.fill]="accentHex()" />
            </g>
            <g class="tassel-item tassel-3">
              <line x1="36" y1="12" x2="36" y2="23" [attr.stroke]="fringeHex()" stroke-width="1.3" />
              <circle cx="36" cy="25" r="2.2" [attr.fill]="fringeHex()" />
            </g>
          </pattern>
        </defs>
        <rect width="1200" height="30" [attr.fill]="'url(#' + patternId() + ')'" />
      </svg>
    </div>
  `,
})
export class SectionDividerComponent {
  private static nextId = 0;
  private readonly uid = ++SectionDividerComponent.nextId;

  readonly band = input<'white' | 'ivory' | 'cream' | 'maroon'>('ivory');
  readonly fringe = input<'gold' | 'white' | 'maroon'>('gold');
  readonly flip = input<boolean>(false);

  protected patternId(): string {
    return `umbrella-divider-${this.band()}-${this.uid}`;
  }

  protected bandHex(): string {
    switch (this.band()) {
      case 'maroon':
        return '#4A0A15';
      case 'cream':
        return '#FFF6E0';
      case 'white':
        return '#FFFFFF';
      default:
        return '#FFFCF5';
    }
  }

  protected fringeHex(): string {
    switch (this.fringe()) {
      case 'white':
        return '#FFFFFF';
      case 'maroon':
        return '#6B0F1F';
      default:
        return '#D7AF29';
    }
  }

  protected accentHex(): string {
    return this.fringe() === 'maroon' ? '#D7AF29' : '#F37522';
  }
}
