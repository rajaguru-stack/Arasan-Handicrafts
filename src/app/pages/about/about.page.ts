import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { IconSetComponent } from '../../components/icon-set.component';
import { MandalaDecorComponent } from '../../components/mandala-decor.component';
import { PatternStripComponent } from '../../components/pattern-strip.component';
import { SectionDividerComponent } from '../../components/section-divider.component';
import { SectionHeadingComponent } from '../../components/section-heading.component';
import { SiteImageComponent } from '../../components/site-image.component';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/site.config';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [
    RouterLink,
    IconSetComponent,
    SectionHeadingComponent,
    SectionDividerComponent,
    PatternStripComponent,
    MandalaDecorComponent,
    SiteImageComponent,
    RevealDirective,
    MagneticDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .trace-rect {
        stroke-dasharray: 1600;
        stroke-dashoffset: 1600;
        transition: stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .is-revealed .trace-rect {
        stroke-dashoffset: 0;
      }

      @keyframes word-rise {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .word-reveal {
        display: inline-block;
        opacity: 0;
      }
      .is-revealed .word-reveal {
        animation: word-rise 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        animation-delay: var(--word-delay, 0ms);
      }

      @media (prefers-reduced-motion: reduce) {
        .trace-rect {
          stroke-dashoffset: 0 !important;
          transition: none !important;
        }
        .word-reveal {
          opacity: 1 !important;
          animation: none !important;
        }
      }
    `,
  ],
  template: `
    <!-- 1. PAGE HEADER BAND (~220px compact on mobile, taller on desktop) -->
    <section
      class="relative text-white overflow-hidden pt-16 md:pt-24"
      style="background: linear-gradient(135deg, #4A0A15 0%, #6B0F1F 55%, #4A0A15 100%);"
    >
      <app-mandala-decor
        tone="gold"
        class="absolute -right-14 -top-8 w-52 h-52 sm:w-72 sm:h-72 opacity-[0.16]"
      />
      <app-mandala-decor
        tone="gold"
        [reverse]="true"
        class="hidden md:block absolute -left-20 -bottom-12 w-60 h-60 opacity-[0.12]"
      />

      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-5 pb-6 md:py-14 text-center space-y-2.5">
        <div appReveal class="inline-flex items-center justify-center gap-3">
          <span class="h-px w-7 sm:w-10 bg-gold" aria-hidden="true"></span>
          <p class="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-gold">
            {{ about.eyebrow }}
            @if (about.eyebrowTa) {
              <span class="mx-1.5 text-gold-light">&bull;</span>
              <span lang="ta" class="text-cream">{{ about.eyebrowTa }}</span>
            }
          </p>
          <span class="h-px w-7 sm:w-10 bg-gold" aria-hidden="true"></span>
        </div>

        <h1 appReveal [revealDelay]="70" class="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          {{ about.title }}
        </h1>
        @if (about.titleTa) {
          <p appReveal [revealDelay]="110" lang="ta" class="font-tamil-serif text-base sm:text-lg text-cream">
            {{ about.titleTa }}
          </p>
        }

        <div appReveal [revealDelay]="120" class="flex justify-center pt-0.5">
          <svg class="w-36 h-3" viewBox="0 0 144 12" fill="none" aria-hidden="true">
            <path d="M4 6 H58" stroke="#D7AF29" stroke-width="1.5" class="svg-draw-line" />
            <path d="M72 1.5 L76.5 6 L72 10.5 L67.5 6 Z" fill="#D7AF29" />
            <path d="M86 6 H140" stroke="#D7AF29" stroke-width="1.5" class="svg-draw-line" />
          </svg>
        </div>
      </div>

      <app-section-divider band="maroon" fringe="gold" />
    </section>

    <!-- 2. STORY SECTION (Mobile: photo on top + overlapping card below; Desktop: card left + tracing gold image right) -->
    <section class="bg-ivory bg-crafted-grain py-10 sm:py-14 lg:py-20">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 items-center">
          <!-- Story Image (Top on mobile, Right on desktop with tracing gold border) -->
          <div class="order-1 lg:order-2 lg:col-start-6 lg:col-end-13 lg:row-start-1">
            <div appReveal class="relative rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-3 shadow-md">
              <svg
                class="pointer-events-none absolute inset-0 w-full h-full"
                viewBox="0 0 400 280"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="396"
                  height="276"
                  rx="20"
                  stroke="#D7AF29"
                  stroke-width="2"
                  class="trace-rect"
                />
              </svg>

              <div class="relative aspect-[14/9] rounded-xl sm:rounded-2xl overflow-hidden bg-maroon">
                <app-site-image
                  slot="about-story"
                  alt="Artisan workshop and traditional handcrafted creations at Arasan Handicrafts, Madurai"
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  imgClass="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <!-- Overlapping White Story Card -->
          <div
            appReveal
            [revealDelay]="80"
            class="order-2 lg:order-1 lg:col-start-1 lg:col-end-7 lg:row-start-1 relative z-10 -mt-8 mx-1 sm:mx-2 lg:mt-0 lg:mx-0 rounded-2xl bg-white border border-gold/55 p-5 sm:p-6 lg:p-9 shadow-[0_18px_40px_-18px_rgba(42,26,26,0.2)] space-y-4"
          >
            <!-- Gold corner ornaments -->
            <span class="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-xs" aria-hidden="true"></span>
            <span class="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-maroon rounded-br-xs" aria-hidden="true"></span>

            <p
              class="text-base sm:text-[17px] text-ink leading-[1.7] first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-gold-deep first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85]"
            >
              {{ about.paragraph1 }}
            </p>
            @if (about.paragraph1Ta) {
              <p lang="ta" class="text-sm sm:text-base text-ink-muted leading-relaxed">
                {{ about.paragraph1Ta }}
              </p>
            }

            <p class="text-base sm:text-[17px] text-ink-muted leading-[1.7]">
              {{ about.paragraph2 }}
            </p>
            @if (about.paragraph2Ta) {
              <p lang="ta" class="text-sm sm:text-base text-ink-muted leading-relaxed">
                {{ about.paragraph2Ta }}
              </p>
            }

            <!-- Highlight chips -->
            <ul class="flex flex-wrap gap-2 pt-2 border-t border-gold/30" aria-label="Craft highlights">
              @for (chip of about.highlights; track chip) {
                <li class="inline-flex items-center rounded-full bg-cream border border-gold/60 px-3 py-1 text-xs font-semibold text-maroon">
                  {{ chip }}
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SIGNATURE LINE FEATURE BAND -->
    <section
      class="relative text-white overflow-hidden"
      style="background: linear-gradient(145deg, #4A0A15 0%, #6B0F1F 52%, #4A0A15 100%);"
    >
      <app-section-divider band="ivory" fringe="gold" />

      <app-mandala-decor
        tone="gold"
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] sm:w-[30rem] sm:h-[30rem] opacity-[0.12]"
      />

      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <!-- Centrepiece Signature Line: word-by-word reveal + gold shimmer -->
        <div class="text-center space-y-3">
          <h2
            appReveal
            class="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-2 md:gap-4"
          >
            @for (phrase of about.signaturePhrases; track phrase; let pIdx = $index) {
              <span class="inline-flex items-center gap-3">
                <span>
                  @for (word of splitWords(phrase); track $index) {
                    <span
                      class="word-reveal text-gold-shimmer mr-1.5"
                      [style.--word-delay]="(pIdx * 3 + $index) * 95 + 'ms'"
                    >
                      {{ word }}
                    </span>
                  }
                </span>
                @if (!$last) {
                  <span class="hidden md:inline-block w-2 h-2 rotate-45 bg-gold shrink-0" aria-hidden="true"></span>
                }
              </span>
            }
          </h2>

          @if (about.signatureLineTa) {
            <p appReveal [revealDelay]="250" lang="ta" class="font-tamil-serif text-base sm:text-lg text-cream">
              {{ about.signatureLineTa }}
            </p>
          }
        </div>
      </div>

      <app-section-divider band="maroon" fringe="gold" />
    </section>

    <!-- 4. WHAT WE CREATE STRIP -->
    <section class="bg-ivory bg-crafted-grain py-12 sm:py-16">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <app-section-heading
          [eyebrow]="about.whatWeCreate.eyebrow"
          [title]="about.whatWeCreate.heading"
          align="center"
          [sideLines]="true"
        />

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          @for (item of about.whatWeCreate.items; track item.title) {
            <article
              appReveal
              [revealDelay]="$index * 90"
              class="group relative rounded-2xl border border-gold/55 bg-white p-5 sm:p-6 space-y-3 shadow-xs transition-all duration-300 hover:border-gold hover:shadow-md md:hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-2deg)_translateY(-4px)]"
            >
              <span class="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold rounded-tr-xs" aria-hidden="true"></span>

              <div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cream border border-gold/65 text-gold-deep shadow-2xs">
                <app-icon-set [name]="item.icon" />
              </div>

              <h3 class="font-display text-xl sm:text-2xl font-bold text-maroon">
                {{ item.title }}
              </h3>
              @if (item.titleTa) {
                <p lang="ta" class="text-xs font-semibold text-gold-deep">{{ item.titleTa }}</p>
              }

              <p class="text-base text-ink-muted leading-[1.7]">
                {{ item.description }}
              </p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 5. QUALITY QUOTE BAND (Cream band — charcoal-free, maroon serif + Tamil + gold shimmer + marquee) -->
    <section aria-label="Brand philosophy" class="bg-cream border-y border-gold/40 overflow-hidden">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 text-center space-y-3">
        <div class="mx-auto w-24 h-0.5 bg-gold-gradient rounded-full" aria-hidden="true"></div>

        <blockquote appReveal class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold italic text-maroon-gold-shimmer">
          “{{ site.tagline }}”
        </blockquote>

        <p appReveal [revealDelay]="140" lang="ta" class="font-tamil-serif text-base sm:text-xl font-semibold text-gold-deep">
          “{{ site.taglineTa }}”
        </p>
      </div>

      <!-- Slow horizontal marquee in English and Tamil -->
      <div class="border-t border-gold/30 bg-white/60 py-2.5 overflow-hidden" aria-hidden="true">
        <div class="animate-marquee text-xs sm:text-sm tracking-[0.16em] uppercase font-semibold text-maroon">
          @for (rep of [0, 1]; track rep) {
            <div class="flex items-center gap-6 pr-6">
              <span>{{ site.tagline }}</span>
              <span class="text-gold-deep">&bull;</span>
              <span lang="ta">{{ site.taglineTa }}</span>
              <span class="text-gold-deep">&bull;</span>
              <span>{{ site.businessName }}</span>
              <span class="text-gold-deep">&bull;</span>
              <span lang="ta">{{ site.businessNameTa }}</span>
              <span class="text-gold-deep">&bull;</span>
            </div>
          }
        </div>
      </div>

      <app-section-divider band="cream" fringe="gold" />
    </section>

    <!-- 6. CLOSING CALL TO ACTION + PATTERN STRIP -->
    <section class="bg-ivory pt-10 sm:pt-14 pb-8">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          appReveal
          class="relative overflow-hidden rounded-3xl text-white border border-gold/55 shadow-lg"
          style="background: linear-gradient(105deg, #4A0A15 0%, #6B0F1F 56%, #B48418 100%);"
        >
          <div class="pointer-events-none absolute inset-y-0 left-0 w-full md:w-1/2 opacity-40 md:opacity-55" aria-hidden="true">
            <app-site-image
              slot="cta-gopuram"
              alt=""
              imgClass="h-full w-full object-cover"
            />
            <div
              class="absolute inset-0"
              style="background: linear-gradient(90deg, rgba(74,10,21,0.25) 0%, rgba(107,15,31,0.92) 85%, #6B0F1F 100%);"
            ></div>
          </div>

          <app-mandala-decor
            tone="gold"
            class="absolute -right-14 -bottom-16 w-72 h-72 opacity-20"
          />

          <div class="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-xl space-y-2.5">
              <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
                {{ about.closingCta.heading }}
              </h2>
              @if (about.closingCta.headingTa) {
                <p lang="ta" class="text-base text-gold-light">{{ about.closingCta.headingTa }}</p>
              }
              <p class="text-base sm:text-[17px] text-cream/95 leading-[1.7]">
                {{ about.closingCta.body }}
              </p>
              @if (about.closingCta.bodyTa) {
                <p lang="ta" class="text-sm text-cream/85">{{ about.closingCta.bodyTa }}</p>
              }
            </div>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                appMagnetic
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-shine inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-full bg-gold hover:bg-gold-light text-maroon font-bold text-sm sm:text-base px-7 py-3 shadow-md transition-colors"
              >
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>{{ about.closingCta.primaryLabel }}</span>
              </a>

              <a
                appMagnetic
                routerLink="/our-craft"
                class="inline-flex items-center justify-center min-h-[48px] rounded-full border-2 border-gold/80 text-white hover:bg-white hover:text-maroon font-semibold text-sm sm:text-base px-6 py-3 transition-colors"
              >
                {{ about.closingCta.secondaryLabel }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-10">
        <app-pattern-strip surface="ivory" />
      </div>
    </section>
  `,
})
export class AboutPageComponent {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  protected readonly site = SITE_CONFIG;
  protected readonly about = SITE_CONFIG.about;
  protected readonly whatsappUrl = buildWhatsAppUrl();

  constructor() {
    const pageTitle = `${this.about.title} | ${this.site.businessName}, Madurai`;
    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: this.about.paragraph1 });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: this.about.paragraph1 });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:site_name', content: this.site.businessName });
    this.metaService.updateTag({ property: 'og:image', content: '/brand/logo.png' });
  }

  protected splitWords(phrase: string): string[] {
    return phrase.trim().split(/\s+/);
  }
}
