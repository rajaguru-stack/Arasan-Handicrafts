import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site.config';
import { MagneticDirective } from '../directives/magnetic.directive';
import { RevealDirective } from '../directives/reveal.directive';
import { IconSetComponent } from './icon-set.component';
import { MandalaDecorComponent } from './mandala-decor.component';

/**
 * Important notice banner placed under the product grid highlighting that
 * every piece is custom-made to order rather than ready-made stock.
 */
@Component({
  selector: 'app-custom-craft-notice',
  standalone: true,
  imports: [RevealDirective, MagneticDirective, IconSetComponent, MandalaDecorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      appReveal
      class="group relative overflow-hidden rounded-2xl border-2 border-gold/75 bg-white p-6 sm:p-9 shadow-[0_14px_34px_-16px_rgba(107,15,31,0.22)]"
    >
      <span
        class="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-xs"
        aria-hidden="true"
      ></span>
      <span
        class="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-maroon rounded-br-xs"
        aria-hidden="true"
      ></span>

      <app-mandala-decor
        tone="gold"
        class="pointer-events-none absolute -right-14 -bottom-16 w-56 h-56 opacity-[0.12]"
      />

      <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex items-start gap-4 sm:gap-5 max-w-3xl">
          <div class="animate-icon-pop shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cream border border-gold/70 text-gold-deep shadow-2xs">
            <app-icon-set name="craft" />
          </div>

          <div class="space-y-1.5">
            <div class="inline-flex items-center gap-2.5">
              <span class="h-px w-6 bg-gold" aria-hidden="true"></span>
              <p class="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold-deep">
                {{ notice.eyebrow }}
              </p>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl font-bold text-maroon leading-tight">
              {{ notice.heading }}
            </h3>

            <p class="text-sm sm:text-base font-medium text-ink leading-relaxed">
              {{ notice.description }}
            </p>
          </div>
        </div>

        <div class="shrink-0">
          <a
            appMagnetic
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
          >
            <span>{{ notice.ctaLabel }}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  `,
})
export class CustomCraftNoticeComponent {
  protected readonly notice = SITE_CONFIG.homeCopy.customOrderNotice;
  protected readonly whatsappUrl = buildWhatsAppUrl(
    'Vanakkam Arasan Handicrafts! I would like to discuss a custom-made order tailored to my requirements.'
  );
}
