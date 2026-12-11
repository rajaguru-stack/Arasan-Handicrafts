import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Repeating temple-border / mango-paisley motif SVG strip.
 */
@Component({
  selector: 'app-pattern-strip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="w-full overflow-hidden leading-none select-none pointer-events-none"
      [class.bg-maroon-deep]="surface() === 'maroon'"
      [class.bg-white]="surface() === 'white'"
      [class.bg-ivory]="surface() === 'ivory'"
      [class.bg-cream]="surface() === 'cream'"
      aria-hidden="true"
    >
      <svg class="w-full h-5 block" viewBox="0 0 1200 24" preserveAspectRatio="none">
        <defs>
          <pattern [attr.id]="patternId()" width="48" height="24" patternUnits="userSpaceOnUse">
            <line
              x1="0"
              y1="2"
              x2="48"
              y2="2"
              stroke="#D7AF29"
              stroke-opacity="0.55"
              stroke-width="1"
            />
            <line
              x1="0"
              y1="22"
              x2="48"
              y2="22"
              stroke="#D7AF29"
              stroke-opacity="0.55"
              stroke-width="1"
            />
            <path
              d="M14 18 C10 18 8 14 11 10 C13 7 18 6 20 8 C18 10 19 13 18 15 C17 17 15.5 18 14 18 Z"
              fill="#D7AF29"
              fill-opacity="0.7"
            />
            <path
              d="M34 6 L39 12 L34 18 L29 12 Z"
              [attr.fill]="surface() === 'maroon' ? '#F0D278' : '#6B0F1F'"
              fill-opacity="0.65"
            />
            <circle cx="24" cy="12" r="1.4" fill="#D7AF29" />
          </pattern>
        </defs>
        <rect width="1200" height="24" [attr.fill]="'url(#' + patternId() + ')'" />
      </svg>
    </div>
  `,
})
export class PatternStripComponent {
  private static nextId = 0;
  private readonly uid = ++PatternStripComponent.nextId;

  readonly surface = input<'maroon' | 'white' | 'ivory' | 'cream'>('ivory');

  protected patternId(): string {
    return `paisley-strip-${this.surface()}-${this.uid}`;
  }
}
