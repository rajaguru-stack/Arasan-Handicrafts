import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomCraftNoticeComponent } from '../../components/custom-craft-notice.component';
import { DustParticlesComponent } from '../../components/dust-particles.component';
import { IconSetComponent } from '../../components/icon-set.component';
import { MandalaDecorComponent } from '../../components/mandala-decor.component';
import { ProductCardComponent } from '../../components/product-card.component';
import { ProductLightboxComponent } from '../../components/product-lightbox.component';
import { SectionDividerComponent } from '../../components/section-divider.component';
import { SectionHeadingComponent } from '../../components/section-heading.component';
import { SiteImageComponent } from '../../components/site-image.component';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/site.config';
import { ProductItem } from '../../data/products.generated';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { ParallaxDirective } from '../../directives/parallax.directive';
import { RevealDirective } from '../../directives/reveal.directive';
import { ProductService } from '../../services/product.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    CustomCraftNoticeComponent,
    DustParticlesComponent,
    MandalaDecorComponent,
    SiteImageComponent,
    SectionDividerComponent,
    SectionHeadingComponent,
    IconSetComponent,
    ProductCardComponent,
    ProductLightboxComponent,
    RevealDirective,
    ParallaxDirective,
    MagneticDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .hero-shell {
        min-height: calc(100svh - 4rem - env(safe-area-inset-bottom, 0px));
      }
      @media (min-width: 768px) {
        .hero-shell {
          min-height: 88vh;
        }
      }

      /* Landscape phone layout: drop tall svh and place photo beside text */
      @media (max-height: 500px) and (orientation: landscape) {
        .hero-shell {
          min-height: auto !important;
        }
        .hero-grid {
          grid-template-columns: 1.15fr 0.85fr !important;
          align-items: center !important;
          padding-top: 4rem !important;
          padding-bottom: 1.25rem !important;
          gap: 1.25rem !important;
        }
        .hero-photo-col {
          order: 2 !important;
          padding-inline: 1rem;
        }
        .hero-photo-frame {
          height: 240px !important;
          border-radius: 999px 999px 18px 18px !important;
        }
        .hero-text-col {
          order: 1 !important;
          margin-top: 0 !important;
          padding-left: 1.25rem !important;
        }
      }

      /* Mobile-only slow Ken Burns zoom (1 -> 1.06 over 18s) */
      @keyframes hero-ken-burns {
        from {
          transform: scale(1);
        }
        to {
          transform: scale(1.06);
        }
      }
      @media (max-width: 767px) {
        .hero-ken-burns {
          animation: hero-ken-burns 18s ease-in-out infinite alternate;
        }
      }

      /* Quote glass chip fades in after 1s */
      @keyframes chip-fade-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .hero-chip-fade {
        opacity: 0;
        animation: chip-fade-in 550ms cubic-bezier(0.22, 1, 0.36, 1) 1s forwards;
      }

      /* Gentle scroll chevron bounce */
      @keyframes chevron-float {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(5px);
        }
      }
      .animate-chevron {
        animation: chevron-float 2.2s ease-in-out infinite;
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
        .hero-ken-burns,
        .animate-chevron,
        .hero-chip-fade,
        .word-reveal {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }
    `,
  ],
  template: `
    <!-- 1. MOBILE-FIRST HERO + TABLET/DESKTOP ARCH HERO -->
    <section
      class="hero-shell relative flex flex-col justify-between overflow-hidden rounded-b-[28px] md:rounded-b-[32px] bg-ivory"
    >
      <!-- Sky-to-ivory background sampled from hero.jpeg (#EDF3F3 -> #FFFCF5) on ALL viewports -->
      <div
        class="pointer-events-none absolute inset-0"
        style="background: linear-gradient(165deg, #EDF3F3 0%, #F6F8F5 46%, #FFFCF5 100%);"
        aria-hidden="true"
      ></div>

      <!-- Rotating low-opacity gold mandala behind the chariot arch -->
      <app-mandala-decor
        tone="gold"
        class="pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 w-72 h-72 md:left-auto md:translate-x-0 md:right-[4%] lg:right-[7%] md:top-1/2 md:-translate-y-1/2 md:w-[30rem] md:h-[30rem] lg:w-[36rem] lg:h-[36rem] opacity-20"
      />

      <!-- Desktop dust particles (max 20) -->
      <app-dust-particles [count]="20" class="hidden md:block z-10" />

      <div class="relative z-10 flex-1 flex items-center">
        <div
          class="hero-grid w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 md:items-center gap-3 md:gap-8 lg:gap-10 px-4 sm:px-6 pt-16 pb-3 md:pt-28 md:pb-10"
        >
          <!-- PHOTO COLUMN: True 641x960 portrait arch on BOTH mobile & desktop (zero chariot cropping!) -->
          <div class="hero-photo-col order-1 md:order-2 md:col-span-5 relative flex justify-center">
            <!-- Mobile-only dust particles (12 motes) -->
            <app-dust-particles [count]="12" class="md:hidden z-20" />

            <!-- Desktop subtle parallax wrapper (disabled below 768px) -->
            <div
              appParallax
              [parallaxSpeed]="0.07"
              [parallaxMinWidth]="768"
              class="relative mx-auto w-auto md:w-full md:max-w-[340px] lg:max-w-[430px] xl:max-w-[480px]"
            >
              <!-- Offset gold hairline frame behind arch -->
              <div
                class="pointer-events-none absolute inset-0 translate-x-[9px] translate-y-[9px] md:translate-x-[14px] md:translate-y-[14px] rounded-t-[999px] rounded-b-[18px] md:rounded-b-[24px] border border-gold/85"
                aria-hidden="true"
              ></div>

              <!-- Swaying umbrella-tassel ornament hanging from top peak of arch -->
              <svg
                class="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 w-12 h-6 md:w-16 md:h-8 text-gold animate-tassel-sway"
                viewBox="0 0 64 32"
                fill="none"
                aria-hidden="true"
              >
                <path d="M8 14 C16 4 48 4 56 14" stroke="currentColor" stroke-width="1.6" />
                <circle cx="32" cy="5" r="2.8" fill="currentColor" />
                <line x1="20" y1="10" x2="20" y2="21" stroke="currentColor" stroke-width="1.3" />
                <circle cx="20" cy="23" r="2" fill="#6B0F1F" />
                <line x1="32" y1="7" x2="32" y2="23" stroke="currentColor" stroke-width="1.4" />
                <circle cx="32" cy="25" r="2.3" fill="currentColor" />
                <line x1="44" y1="10" x2="44" y2="21" stroke="currentColor" stroke-width="1.3" />
                <circle cx="44" cy="23" r="2" fill="#6B0F1F" />
              </svg>

              <!-- Portrait Arch Photo Frame matching 641x960 aspect ratio -->
              <div
                class="hero-photo-frame group relative h-[39svh] sm:h-[42svh] md:h-auto aspect-[641/960] md:w-full md:max-h-[76vh] overflow-hidden rounded-t-[999px] rounded-b-[18px] md:rounded-b-[24px] border border-gold/75 shadow-[0_18px_40px_-14px_rgba(107,15,31,0.28)] bg-[#EDF3F3]"
              >
                <div class="h-full w-full translate-y-3 md:translate-y-6 hero-ken-burns md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-105">
                  <app-site-image
                    slot="hero"
                    alt="Decorated temple chariot (Ther) with round finial crafted by Arasan Handicrafts"
                    [priority]="true"
                    sizes="(max-width: 767px) 260px, 45vw"
                    imgClass="h-full w-full object-cover object-top transition-opacity duration-300"
                  />
                </div>

                <!-- Smooth sky blend at top so lowered image has zero seam -->
                <div
                  class="pointer-events-none absolute inset-x-0 top-0 h-8 md:h-10"
                  style="background: linear-gradient(180deg, #EDF3F3 0%, rgba(237,243,243,0.45) 55%, transparent 100%);"
                  aria-hidden="true"
                ></div>
              </div>

              <!-- Floating glass quote chip overlapping bottom-left edge of arch frame -->
              <div
                class="hero-chip-fade pointer-events-none absolute -left-5 bottom-3 md:-left-6 md:bottom-8 z-30 inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-white/88 backdrop-blur-md border border-gold/70 px-2.5 py-1 md:px-3 md:py-1.5 shadow-md"
              >
                <svg class="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 text-gold-deep" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 2v2" />
                  <path d="M3 13a9 9 0 0 1 18 0Z" fill="#D7AF29" fill-opacity="0.25" />
                  <path d="M12 13v8a2 2 0 0 0 4 0" />
                </svg>
                <span class="text-[10px] sm:text-[11px] md:text-xs font-semibold text-maroon whitespace-nowrap">
                  {{ site.tagline }}
                </span>
              </div>
            </div>
          </div>

          <!-- TEXT & CTA COLUMN: Cleanly below arch on mobile, Left ~55% on tablet/desktop -->
          <div
            class="hero-text-col order-2 md:order-1 md:col-span-7 relative z-20 pt-1 md:pt-0 text-center md:text-left space-y-2 sm:space-y-3 md:space-y-5"
          >
            <!-- Eyebrow "TRADITION" with gold side lines -->
            <div appReveal [revealDelay]="0" class="inline-flex items-center justify-center md:justify-start gap-2.5 sm:gap-3">
              <span class="h-px w-7 sm:w-10 bg-gold" aria-hidden="true"></span>
              <p class="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-gold-deep">
                {{ site.homeCopy.heroEyebrow }}
              </p>
              <span class="h-px w-7 sm:w-10 bg-gold" aria-hidden="true"></span>
            </div>

            <h1
              appReveal
              [revealDelay]="80"
              class="font-display text-[30px] sm:text-[36px] md:text-[clamp(2.85rem,4.3vw,4.75rem)] font-bold text-maroon leading-[1.06]"
            >
              {{ site.homeCopy.heroHeadline }}
            </h1>

            <p
              appReveal
              [revealDelay]="150"
              class="max-w-xl mx-auto md:mx-0 text-xs sm:text-sm md:text-lg text-ink-muted leading-relaxed"
            >
              {{ site.homeCopy.heroSubline }}
            </p>

            <!-- Buttons: full-width stacked (>=48px) on mobile, side-by-side on md+ -->
            <div
              appReveal
              [revealDelay]="220"
              class="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-3.5 pt-1"
            >
              <a
                appMagnetic
                routerLink="/our-craft"
                class="btn-shine inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm sm:text-base px-7 py-3 shadow-sm transition-colors"
              >
                <span>{{ site.homeCopy.heroCtaLabel }}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <a
                appMagnetic
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full border-2 border-maroon bg-white hover:bg-maroon hover:text-white text-maroon font-semibold text-sm sm:text-base px-6 py-3 transition-colors"
              >
                <span>{{ site.homeCopy.heroWhatsappCtaLabel }}</span>
              </a>
            </div>

            <!-- Desktop 3 mini trust items from site.config.ts -->
            <ul
              appReveal
              [revealDelay]="290"
              class="hidden md:flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-gold/40 text-xs lg:text-sm font-medium text-ink-muted"
            >
              @for (trust of site.homeCopy.heroTrustItems; track trust) {
                <li class="inline-flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true"></span>
                  <span>{{ trust }}</span>
                </li>
              }
            </ul>

            <!-- Mobile gentle bouncing scroll chevron -->
            <div class="md:hidden flex justify-center pt-0.5" aria-hidden="true">
              <svg class="w-4 h-4 text-gold-deep animate-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Scalloped gold umbrella-fringe bottom divider -->
      <app-section-divider band="ivory" fringe="gold" />
    </section>

    <!-- 2. BRAND QUOTE STRIP DIRECTLY UNDER HERO -->
    <section
      aria-label="Brand philosophy"
      class="relative bg-maroon text-white overflow-hidden"
      style="background: linear-gradient(90deg, #4A0A15 0%, #6B0F1F 50%, #4A0A15 100%);"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6 py-7 sm:py-9 text-center space-y-1.5">
        <blockquote appReveal class="font-display text-2xl sm:text-3xl lg:text-4xl font-bold italic">
          @for (word of taglineWords; track $index) {
            <span
              class="word-reveal text-gold-shimmer mr-1.5 sm:mr-2"
              [style.--word-delay]="$index * 100 + 'ms'"
            >
              {{ word }}
            </span>
          }
        </blockquote>
        <p appReveal [revealDelay]="280" lang="ta" class="font-tamil-serif text-sm sm:text-base text-cream">
          “{{ site.taglineTa }}”
        </p>
      </div>
    </section>

    <!-- 3. ABOUT TEASER (White overlapping card on left over large rounded fabric photo on right) -->
    <section class="bg-ivory bg-crafted-grain py-12 sm:py-16 lg:py-20">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
          <!-- White overlapping card (order-2 on mobile so image stacks above) -->
          <div
            appReveal
            class="order-2 lg:order-1 lg:col-start-1 lg:col-end-7 lg:row-start-1 relative z-10 rounded-2xl bg-white border border-gold/45 p-7 sm:p-10 shadow-[0_18px_40px_-18px_rgba(42,26,26,0.18)] space-y-4"
          >
            <app-section-heading
              [eyebrow]="site.homeCopy.aboutEyebrow"
              [title]="site.homeCopy.aboutTeaserHeading"
            />
            <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
              {{ site.homeCopy.aboutTeaserBody }}
            </p>
            <div class="pt-1">
              <a
                routerLink="/about"
                class="link-underline inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-maroon"
              >
                <span>Read our story</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          <!-- Large rounded fabric photo (order-1 on mobile) -->
          <div
            appReveal
            [revealDelay]="90"
            class="order-1 lg:order-2 lg:col-start-6 lg:col-end-13 lg:row-start-1 overflow-hidden rounded-3xl border border-gold/45 shadow-md aspect-[14/9] bg-maroon"
          >
            <app-site-image
              slot="about-fabric"
              alt="Embroidered traditional maroon and gold temple fabric"
              fallbackVariant="maroon-gold"
              imgClass="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 4. OUR CRAFT (4 image tiles: 2 cols mobile, 4 cols desktop) -->
    <section class="bg-white bg-crafted-grain py-12 sm:py-16 border-t border-gold/25">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <app-section-heading
          [eyebrow]="site.homeCopy.craftEyebrow"
          [title]="site.homeCopy.craftHeading"
          align="center"
          [sideLines]="true"
        />

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          @for (tile of site.homeCopy.craftTiles; track tile.slot) {
            <a
              appReveal
              [revealDelay]="$index * 70"
              routerLink="/our-craft"
              [queryParams]="{ category: tile.categoryMatch }"
              class="group flex flex-col rounded-2xl border border-gold/45 bg-white shadow-xs overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_14px_34px_-12px_rgba(215,175,41,0.45)]"
            >
              <div class="aspect-[9/7] w-full overflow-hidden bg-maroon">
                <app-site-image
                  [slot]="tile.slot"
                  [alt]="tile.title"
                  fallbackVariant="maroon-gold"
                  imgClass="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div class="bg-white px-3.5 py-3 sm:px-4 sm:py-3.5 text-center border-t border-gold/25">
                <h3 class="font-display text-base sm:text-lg font-bold text-maroon group-hover:text-gold-deep transition-colors">
                  {{ tile.title }}
                </h3>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- 5. FEATURED PRODUCTS FROM PRODUCTS FOLDER (8-item grid) -->
    <section class="bg-ivory bg-crafted-grain py-12 sm:py-16 border-t border-gold/25">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <app-section-heading
            eyebrow="FROM OUR COLLECTION"
            title="Featured Craft Pieces"
          />

          <a
            appMagnetic
            routerLink="/our-craft"
            class="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border-2 border-maroon bg-white hover:bg-maroon hover:text-white px-5 py-2 text-sm font-semibold text-maroon transition-colors"
          >
            <span>View all</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        @if (featured().length > 0) {
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            @for (item of featured(); track item.id) {
              <div appReveal [revealDelay]="$index * 60">
                <app-product-card
                  [product]="item"
                  [showCategory]="productService.hasMultipleCategories()"
                  (selectProduct)="activeProduct.set($event)"
                />
              </div>
            }
          </div>
        } @else {
          <div class="rounded-2xl border border-gold/45 bg-white p-8 text-center space-y-3">
            <p class="font-display text-2xl font-bold text-maroon">
              Our collection is being curated — please check back soon
            </p>
            <p class="text-sm text-ink-muted">
              Have a custom requirement in mind? Reach out to us directly.
            </p>
            <a
              routerLink="/contact"
              class="btn-shine inline-flex items-center justify-center rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-5 py-2.5"
            >
              Contact Us
            </a>
          </div>
        }

        <!-- Important Custom-Made Notice directly under Featured Products -->
        <div class="mt-8 sm:mt-10">
          <app-custom-craft-notice />
        </div>
      </div>
    </section>

    <!-- 6. WHY CHOOSE US (Cream band with rounded ends + thin vertical gold dividers) -->
    <section class="bg-ivory py-4 sm:py-6">
      <div class="mx-auto max-w-6xl px-3 sm:px-6">
        <div class="rounded-3xl bg-cream border border-gold/45 px-5 sm:px-10 py-10 sm:py-14 shadow-xs">
          <div class="mb-10">
            <app-section-heading
              [eyebrow]="site.homeCopy.whyEyebrow"
              title="Crafted for Generations"
              align="center"
              [sideLines]="true"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-gold/45">
            @for (item of site.homeCopy.whyChooseItems; track item.title) {
              <div
                appReveal
                [revealDelay]="$index * 80"
                class="group px-4 py-5 sm:py-4 lg:px-6 text-center space-y-3"
              >
                <div class="animate-icon-pop mx-auto inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-gold/60 text-gold-deep shadow-2xs">
                  <app-icon-set [name]="item.icon" />
                </div>
                <h3 class="font-display text-xl font-bold text-maroon">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-ink-muted leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- 7. CTA BANNER (Rounded maroon-to-gold gradient, cta-gopuram.jpg on left, gold Contact Us pill) -->
    <section class="bg-ivory py-10 sm:py-14">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          appReveal
          class="relative overflow-hidden rounded-3xl text-white border border-gold/55 shadow-lg"
          style="background: linear-gradient(105deg, #4A0A15 0%, #6B0F1F 56%, #B48418 100%);"
        >
          <!-- Left gopuram photo fading into the maroon gradient -->
          <div class="pointer-events-none absolute inset-y-0 left-0 w-full md:w-1/2 opacity-40 md:opacity-55" aria-hidden="true">
            <app-site-image
              slot="cta-gopuram"
              alt=""
              fallbackVariant="maroon-gold"
              imgClass="h-full w-full object-cover"
            />
            <div
              class="absolute inset-0"
              style="background: linear-gradient(90deg, rgba(74,10,21,0.25) 0%, rgba(107,15,31,0.92) 85%, #6B0F1F 100%);"
            ></div>
          </div>

          <!-- Ornamental mandala fading in on right -->
          <app-mandala-decor
            tone="gold"
            class="absolute -right-14 -bottom-16 w-72 h-72 opacity-20"
          />

          <div class="relative z-10 px-6 sm:px-12 py-10 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-xl space-y-2.5">
              <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
                {{ site.homeCopy.ctaHeading }}
              </h2>
              <p class="text-sm sm:text-base text-cream/95 leading-relaxed">
                {{ site.homeCopy.ctaBody }}
              </p>
            </div>

            <div class="shrink-0">
              <a
                appMagnetic
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-gold hover:bg-gold-light text-maroon font-bold text-sm sm:text-base px-7 py-3.5 shadow-md transition-colors"
              >
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>{{ site.homeCopy.ctaButtonLabel }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <app-product-lightbox
      [product]="activeProduct()"
      [hasMultiple]="featured().length > 1"
      (closed)="activeProduct.set(null)"
      (previous)="stepProduct(-1)"
      (next)="stepProduct(1)"
    />
  `,
})
export class HomePageComponent {
  private readonly seo = inject(SeoService);
  protected readonly productService = inject(ProductService);
  protected readonly site = SITE_CONFIG;
  protected readonly whatsappUrl = buildWhatsAppUrl();
  protected readonly taglineWords = `“${SITE_CONFIG.tagline}”`.split(' ');

  protected readonly featured = computed(() => this.productService.featuredProducts());
  protected readonly activeProduct = signal<ProductItem | null>(null);

  constructor() {
    this.seo.update({
      title: 'Home — Quality is our uniqueness',
      description:
        'Arasan Handicrafts (அரசன் ஹேண்டிகிராப்ஸ்) — Traditional temple decorations, premium fabrics, and handcrafted heritage.',
    });
  }

  protected stepProduct(delta: number): void {
    const items = this.featured();
    const current = this.activeProduct();
    if (!current || items.length < 2) return;
    const idx = items.findIndex((p) => p.id === current.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + items.length) % items.length;
    this.activeProduct.set(items[nextIdx]);
  }
}
