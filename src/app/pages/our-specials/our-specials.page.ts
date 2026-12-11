import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomCraftNoticeComponent } from '../../components/custom-craft-notice.component';
import { PageBannerComponent } from '../../components/page-banner.component';
import { ProductCardComponent } from '../../components/product-card.component';
import { ProductLightboxComponent } from '../../components/product-lightbox.component';
import { ProductItem } from '../../data/products.generated';
import { RevealDirective } from '../../directives/reveal.directive';
import { ProductService } from '../../services/product.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-our-specials-page',
  standalone: true,
  imports: [
    RouterLink,
    CustomCraftNoticeComponent,
    PageBannerComponent,
    ProductCardComponent,
    ProductLightboxComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      @keyframes filter-item-in {
        from {
          opacity: 0;
          transform: scale(0.95) translateY(10px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }
      .filter-item-enter {
        animation: filter-item-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (prefers-reduced-motion: reduce) {
        .filter-item-enter {
          animation: none !important;
        }
      }
    `,
  ],
  template: `
    <app-page-banner
      eyebrow="Handcrafted Collection"
      title="Our Craft"
      subtitle="Tap any piece to inspect up close, or enquire directly on WhatsApp."
    />

    <section class="bg-ivory bg-crafted-grain">
      <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        @if (productService.allProducts().length > 0) {
          <!-- Filter & Search Controls -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            @if (productService.hasMultipleCategories()) {
              <div
                role="group"
                aria-label="Filter by category"
                class="relative flex flex-wrap items-center gap-2 pb-1.5"
              >
                <button
                  #chipBtn
                  type="button"
                  data-category="All"
                  (click)="productService.setCategory('All')"
                  [attr.aria-pressed]="productService.selectedCategory() === 'All'"
                  class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer"
                  [class.bg-maroon]="productService.selectedCategory() === 'All'"
                  [class.text-white]="productService.selectedCategory() === 'All'"
                  [class.border-maroon]="productService.selectedCategory() === 'All'"
                  [class.bg-white]="productService.selectedCategory() !== 'All'"
                  [class.text-ink-muted]="productService.selectedCategory() !== 'All'"
                  [class.border-gold/55]="productService.selectedCategory() !== 'All'"
                >
                  All ({{ productService.allProducts().length }})
                </button>

                @for (category of productService.categories(); track category) {
                  <button
                    #chipBtn
                    type="button"
                    [attr.data-category]="category"
                    (click)="productService.setCategory(category)"
                    [attr.aria-pressed]="productService.selectedCategory() === category"
                    class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer"
                    [class.bg-maroon]="productService.selectedCategory() === category"
                    [class.text-white]="productService.selectedCategory() === category"
                    [class.border-maroon]="productService.selectedCategory() === category"
                    [class.bg-white]="productService.selectedCategory() !== category"
                    [class.text-ink-muted]="productService.selectedCategory() !== category"
                    [class.border-gold/55]="productService.selectedCategory() !== category"
                  >
                    {{ category }}
                  </button>
                }

                <!-- Sliding gold highlight indicator -->
                @if (indicator().ready) {
                  <span
                    class="pointer-events-none absolute left-0 top-0 h-[3px] w-1 origin-left rounded-full bg-gold transition-transform duration-300 ease-out"
                    [style.transform]="
                      'translate3d(' +
                      indicator().x +
                      'px, ' +
                      indicator().y +
                      'px, 0) scaleX(' +
                      indicator().w +
                      ')'
                    "
                    aria-hidden="true"
                  ></span>
                }
              </div>
            }

            <!-- Search Box -->
            <div class="relative w-full md:w-80 md:ml-auto">
              <label for="craft-search" class="sr-only">Search craft items by name</label>
              <svg
                class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="craft-search"
                type="search"
                [value]="productService.searchQuery()"
                (input)="onSearchInput($event)"
                placeholder="Search handcrafted pieces..."
                class="w-full rounded-full border border-gold/65 bg-white pl-10 pr-10 py-2.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-maroon focus:outline-hidden transition-colors"
              />
              @if (productService.searchQuery()) {
                <button
                  type="button"
                  (click)="productService.setSearchQuery('')"
                  aria-label="Clear search"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-ink-muted hover:text-maroon px-1.5 py-0.5 cursor-pointer"
                >
                  &times;
                </button>
              }
            </div>
          </div>

          <!-- Product Grid -->
          @if (productService.filteredProducts().length > 0) {
            <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              @for (item of productService.filteredProducts(); track item.id) {
                <div
                  appReveal
                  [revealDelay]="$index * 50"
                  class="filter-item-enter"
                  [style.animation-delay]="$index * 35 + 'ms'"
                >
                  <app-product-card
                    [product]="item"
                    [showCategory]="productService.hasMultipleCategories()"
                    (selectProduct)="activeProduct.set($event)"
                  />
                </div>
              }
            </div>
          } @else {
            <div class="rounded-2xl border border-gold/50 bg-white p-10 text-center space-y-3">
              <p class="font-display text-2xl font-bold text-maroon">
                No matching pieces found
              </p>
              <p class="text-sm text-ink-muted">
                Try clearing your search or choosing another category.
              </p>
              <button
                type="button"
                (click)="productService.resetFilters()"
                class="btn-shine inline-flex items-center justify-center rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-5 py-2.5 cursor-pointer"
              >
                Show All Pieces
              </button>
            </div>
          }
        } @else {
          <div class="rounded-2xl border border-gold/55 bg-white p-10 sm:p-14 text-center space-y-4 max-w-2xl mx-auto">
            <img
              src="/brand/logo-mark.png"
              alt=""
              aria-hidden="true"
              width="586"
              height="1025"
              class="mx-auto h-24 w-auto opacity-85"
            />
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-maroon">
              Our collection is being curated — please check back soon
            </h2>
            <p class="text-sm sm:text-base text-ink-muted">
              Looking for something specific or a custom-crafted order? Get in touch with us directly.
            </p>
            <a
              routerLink="/contact"
              class="btn-shine inline-flex items-center justify-center rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-6 py-3"
            >
              Contact Us
            </a>
          </div>
        }

        <!-- Important Custom-Made Notice directly under the product grid -->
        <div class="pt-4">
          <app-custom-craft-notice />
        </div>
      </div>
    </section>

    <app-product-lightbox
      [product]="activeProduct()"
      [hasMultiple]="productService.filteredProducts().length > 1"
      (closed)="activeProduct.set(null)"
      (previous)="stepProduct(-1)"
      (next)="stepProduct(1)"
    />
  `,
})
export class OurSpecialsPageComponent {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly productService = inject(ProductService);
  protected readonly activeProduct = signal<ProductItem | null>(null);
  protected readonly indicator = signal({ ready: false, x: 0, y: 0, w: 0 });

  private readonly chipBtns = viewChildren<ElementRef<HTMLButtonElement>>('chipBtn');

  constructor() {
    this.seo.update({
      title: 'Our Craft',
      description:
        'Explore temple umbrellas, chariot decorations, fur & velvet fabrics, and decorative materials crafted by Arasan Handicrafts.',
    });

    // Support deep-linked category pre-filtering from Home Craft tiles (?category=...)
    const requestedCategory = this.route.snapshot.queryParamMap.get('category');
    if (requestedCategory) {
      const match = this.productService
        .categories()
        .find((c) => c.toLowerCase() === requestedCategory.toLowerCase());
      if (match) {
        this.productService.setCategory(match);
      }
    }

    effect(() => {
      const selected = this.productService.selectedCategory();
      const buttons = this.chipBtns();
      if (!isPlatformBrowser(this.platformId) || buttons.length === 0) return;

      queueMicrotask(() => {
        const match = buttons.find(
          (ref) => ref.nativeElement.dataset['category'] === selected
        )?.nativeElement;

        if (!match) {
          this.indicator.set({ ready: false, x: 0, y: 0, w: 0 });
          return;
        }

        const x = match.offsetLeft + 10;
        const y = match.offsetTop + match.offsetHeight + 4;
        const w = Math.max(12, match.offsetWidth - 20);
        this.indicator.set({ ready: true, x, y, w });
      });
    });
  }

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value ?? '';
    this.productService.setSearchQuery(value);
  }

  protected stepProduct(delta: number): void {
    const items = this.productService.filteredProducts();
    const current = this.activeProduct();
    if (!current || items.length < 2) return;
    const idx = items.findIndex((p) => p.id === current.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + items.length) % items.length;
    this.activeProduct.set(items[nextIdx]);
  }
}
