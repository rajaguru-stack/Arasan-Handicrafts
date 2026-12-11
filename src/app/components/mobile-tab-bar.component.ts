import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-mobile-tab-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Mobile navigation"
      class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gold/40 shadow-[0_-6px_22px_rgba(42,26,26,0.08)] pb-safe"
    >
      <div class="relative grid grid-cols-4 h-16 max-w-lg mx-auto">
        <!-- Sliding maroon/gold active pill indicator -->
        <div
          class="pointer-events-none absolute top-1.5 left-0 w-1/4 flex justify-center transition-transform duration-300 ease-out"
          [style.transform]="'translateX(' + activeIndex() * 100 + '%)'"
          aria-hidden="true"
        >
          <span class="w-12 h-7 rounded-full bg-maroon border border-gold/75 shadow-xs"></span>
        </div>

        <!-- Home -->
        <a
          routerLink="/"
          routerLinkActive="text-maroon font-semibold [&_.tab-icon]:text-white"
          [routerLinkActiveOptions]="{ exact: true }"
          class="relative z-10 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-muted hover:text-maroon transition-colors"
        >
          <span class="tab-icon inline-flex items-center justify-center w-10 h-7 transition-colors">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
            </svg>
          </span>
          <span>Home</span>
        </a>

        <!-- About -->
        <a
          routerLink="/about"
          routerLinkActive="text-maroon font-semibold [&_.tab-icon]:text-white"
          class="relative z-10 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-muted hover:text-maroon transition-colors"
        >
          <span class="tab-icon inline-flex items-center justify-center w-10 h-7 transition-colors">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </span>
          <span>About</span>
        </a>

        <!-- Our Craft -->
        <a
          routerLink="/our-craft"
          routerLinkActive="text-maroon font-semibold [&_.tab-icon]:text-white"
          class="relative z-10 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-muted hover:text-maroon transition-colors"
        >
          <span class="tab-icon inline-flex items-center justify-center w-10 h-7 transition-colors">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
            </svg>
          </span>
          <span>Our Craft</span>
        </a>

        <!-- Contact -->
        <a
          routerLink="/contact"
          routerLinkActive="text-maroon font-semibold [&_.tab-icon]:text-white"
          class="relative z-10 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-muted hover:text-maroon transition-colors"
        >
          <span class="tab-icon inline-flex items-center justify-center w-10 h-7 transition-colors">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <span>Contact</span>
        </a>
      </div>
    </nav>
  `,
})
export class MobileTabBarComponent {
  private readonly router = inject(Router);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: '/' }
  );

  protected readonly activeIndex = computed(() => {
    const url = this.currentUrl();
    if (url.startsWith('/about')) return 1;
    if (url.startsWith('/our-craft') || url.startsWith('/our-specials')) return 2;
    if (url.startsWith('/contact')) return 3;
    return 0;
  });
}
