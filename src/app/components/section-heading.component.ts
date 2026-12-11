import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

/**
 * Heritage section heading with uppercase gold eyebrow (optionally flanked
 * by gold hairlines), bold maroon serif title, and self-drawing gold ornament.
 */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      appReveal
      [class.text-center]="align() === 'center'"
      [class.mx-auto]="align() === 'center'"
      class="space-y-2 max-w-2xl"
    >
      @if (eyebrow()) {
        <div
          class="inline-flex items-center gap-3"
          [class.justify-center]="align() === 'center'"
        >
          @if (sideLines()) {
            <span class="h-px w-8 sm:w-12 bg-gold" aria-hidden="true"></span>
          }
          <p
            class="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold"
            [class.text-gold-deep]="!dark()"
            [class.text-gold]="dark()"
          >
            {{ eyebrow() }}
          </p>
          @if (sideLines()) {
            <span class="h-px w-8 sm:w-12 bg-gold" aria-hidden="true"></span>
          }
        </div>
      }

      <h2
        class="font-display text-3xl sm:text-4xl font-bold leading-tight"
        [class.text-maroon]="!dark()"
        [class.text-white]="dark()"
      >
        {{ title() }}
      </h2>

      @if (showUnderline()) {
        <svg
          [class.mx-auto]="align() === 'center'"
          class="w-36 h-3.5 block"
          viewBox="0 0 144 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 7 H58"
            stroke="#D7AF29"
            stroke-width="1.5"
            stroke-linecap="round"
            class="svg-draw-line"
          />
          <path
            d="M72 2 L77 7 L72 12 L67 7 Z"
            stroke="#D7AF29"
            stroke-width="1.3"
            fill="#6B0F1F"
            fill-opacity="0.2"
          />
          <path
            d="M86 7 H142"
            stroke="#D7AF29"
            stroke-width="1.5"
            stroke-linecap="round"
            class="svg-draw-line"
          />
        </svg>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly eyebrow = input<string>('');
  readonly title = input.required<string>();
  readonly align = input<'left' | 'center'>('left');
  readonly dark = input<boolean>(false);
  readonly sideLines = input<boolean>(false);
  readonly showUnderline = input<boolean>(true);
}
