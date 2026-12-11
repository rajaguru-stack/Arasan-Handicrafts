import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site.config';
import { MagneticDirective } from '../directives/magnetic.directive';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="fixed top-0 inset-x-0 z-40 transition-all duration-300"
      [class.bg-transparent]="isTransparentOverHero()"
      [class.bg-white/95]="!isTransparentOverHero()"
      [class.backdrop-blur-md]="!isTransparentOverHero()"
      [class.shadow-md]="scrolled()"
      [class.border-b]="!isTransparentOverHero()"
      [class.border-gold/30]="!isTransparentOverHero()"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 h-14 md:h-20 flex items-center justify-between gap-4">
        <!-- Left: Full logo + thin vertical gold divider + ARASAN / HANDICRAFTS -->
        <a
          routerLink="/"
          class="flex items-center gap-2 sm:gap-3 group rounded-lg transition-transform duration-300"
          [class.scale-95]="scrolled()"
        >
          <img
            src="/brand/logo.png"
            alt="Arasan Handicrafts logo"
            width="748"
            height="1080"
            class="h-9 sm:h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span class="h-7 w-px bg-gold shrink-0" aria-hidden="true"></span>

          <span class="font-display uppercase tracking-[0.18em] text-[10px] sm:text-xs leading-tight font-semibold text-maroon">
            <span class="block">ARASAN</span>
            <span class="block">HANDICRAFTS</span>
          </span>
        </a>

        <!-- Center / Right: Horizontal Nav + Enquire Pill (md+) -->
        <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-5 lg:gap-7">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-maroon font-semibold after:scale-x-100"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              class="relative py-2 text-sm lg:text-base font-medium text-ink hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[2px] after:bg-maroon after:origin-left after:scale-x-0 after:transition-transform after:duration-250 hover:after:scale-x-100"
            >
              {{ item.label }}
            </a>
          }

          <a
            appMagnetic
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-shine ml-1 inline-flex items-center gap-2 rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors"
          >
            <svg class="w-4 h-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
            </svg>
            <span>Enquire</span>
          </a>
        </nav>

        <!-- Mobile slim right-side Enquire pill -->
        <a
          [href]="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="md:hidden inline-flex items-center gap-1.5 rounded-full bg-maroon hover:bg-maroon-deep text-white px-3.5 py-1.5 text-xs font-semibold shadow-xs transition-colors"
        >
          <span>Enquire</span>
        </a>
      </div>
    </header>
  `,
})
export class SiteHeaderComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly whatsappUrl = buildWhatsAppUrl();
  protected readonly scrolled = signal(false);

  protected readonly navItems = [
    { path: '/', label: 'Home', exact: true },
    { path: '/about', label: 'About', exact: false },
    { path: '/our-craft', label: 'Our Craft', exact: false },
    { path: '/contact', label: 'Contact', exact: false },
  ] as const;

  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: '/' }
  );

  protected readonly isTransparentOverHero = computed(() => {
    const url = this.currentUrl().split('?')[0];
    return (url === '/' || url === '') && !this.scrolled();
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      const onScroll = () => {
        this.scrolled.set(window.scrollY > 24);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
      });
    });
  }
}
