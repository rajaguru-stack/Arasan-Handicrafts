import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';
import { MandalaDecorComponent } from './mandala-decor.component';
import { PatternStripComponent } from './pattern-strip.component';
import { SectionDividerComponent } from './section-divider.component';

/**
 * Maroon gradient page banner with rotating gold mandala watermark,
 * eyebrow, serif title, temple-border strip, and scalloped fringe edge.
 */
@Component({
  selector: 'app-page-banner',
  standalone: true,
  imports: [RevealDirective, MandalaDecorComponent, PatternStripComponent, SectionDividerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative text-white overflow-hidden pt-16 md:pt-20"
      style="background: linear-gradient(135deg, #4A0A15 0%, #6B0F1F 55%, #4A0A15 100%);"
    >
      <app-mandala-decor
        tone="gold"
        class="absolute -right-16 -top-10 w-64 h-64 sm:w-80 sm:h-80 opacity-[0.14]"
      />
      <app-mandala-decor
        tone="gold"
        [reverse]="true"
        class="hidden md:block absolute -left-20 -bottom-14 w-60 h-60 opacity-[0.1]"
      />

      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 text-center space-y-3">
        @if (eyebrow()) {
          <div appReveal class="inline-flex items-center justify-center gap-3">
            <span class="h-px w-8 bg-gold" aria-hidden="true"></span>
            <p class="text-xs uppercase tracking-[0.22em] font-semibold text-gold">
              {{ eyebrow() }}
              @if (eyebrowTa()) {
                <span class="mx-1.5 text-gold-light">&bull;</span>
                <span lang="ta" class="text-cream">{{ eyebrowTa() }}</span>
              }
            </p>
            <span class="h-px w-8 bg-gold" aria-hidden="true"></span>
          </div>
        }

        <h1 appReveal [revealDelay]="80" class="font-display text-4xl sm:text-5xl font-bold text-white">
          {{ title() }}
        </h1>

        <div appReveal [revealDelay]="130" class="flex justify-center">
          <svg class="w-40 h-3.5" viewBox="0 0 160 14" fill="none" aria-hidden="true">
            <path d="M4 7 H66" stroke="#D7AF29" stroke-width="1.5" class="svg-draw-line" />
            <path d="M80 2 L85 7 L80 12 L75 7 Z" fill="#D7AF29" />
            <path d="M94 7 H156" stroke="#D7AF29" stroke-width="1.5" class="svg-draw-line" />
          </svg>
        </div>

        @if (subtitle()) {
          <p appReveal [revealDelay]="170" class="max-w-2xl mx-auto text-sm sm:text-base text-white/90">
            {{ subtitle() }}
            @if (subtitleTa()) {
              <span class="mx-1.5 text-gold">&bull;</span>
              <span lang="ta" class="text-cream">{{ subtitleTa() }}</span>
            }
          </p>
        }
      </div>

      <app-pattern-strip surface="maroon" />
      <app-section-divider band="maroon" fringe="gold" />
    </section>
  `,
})
export class PageBannerComponent {
  readonly eyebrow = input<string>('');
  readonly eyebrowTa = input<string>('');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly subtitleTa = input<string>('');
}
