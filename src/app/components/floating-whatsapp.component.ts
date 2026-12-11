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
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site.config';
import { MagneticDirective } from '../directives/magnetic.directive';

@Component({
  selector: 'app-floating-whatsapp',
  standalone: true,
  imports: [MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="fixed right-4 bottom-20 md:bottom-6 md:right-6 z-30 transition-all duration-300"
      [class.opacity-0]="hideOnMobileHeroTop()"
      [class.pointer-events-none]="hideOnMobileHeroTop()"
      [class.translate-y-3]="hideOnMobileHeroTop()"
      [class.md:opacity-100]="hideOnMobileHeroTop()"
      [class.md:pointer-events-auto]="hideOnMobileHeroTop()"
      [class.md:translate-y-0]="hideOnMobileHeroTop()"
    >
      <span
        class="pointer-events-none absolute inset-0 rounded-full bg-gold/45 animate-pulse-ring"
        aria-hidden="true"
      ></span>

      <a
        appMagnetic
        [href]="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        [attr.aria-label]="'Chat with ' + site.businessName + ' on WhatsApp'"
        class="btn-shine relative inline-flex items-center gap-2 rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold px-4 py-3 shadow-lg shadow-maroon/25 border border-gold/70 transition-all duration-200 hover:-translate-y-0.5"
      >
        <svg class="w-5 h-5 shrink-0 text-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
        <span class="hidden sm:inline text-sm tracking-wide">WhatsApp</span>
      </a>
    </div>
  `,
})
export class FloatingWhatsappComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly whatsappUrl = buildWhatsAppUrl();

  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly scrolledPastHero = signal(false);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: '/' }
  );

  protected readonly hideOnMobileHeroTop = computed(() => {
    const url = this.currentUrl().split('?')[0];
    return (url === '/' || url === '') && !this.scrolledPastHero();
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      const onScroll = () => {
        this.scrolledPastHero.set(window.scrollY > 240);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
      });
    });
  }
}
