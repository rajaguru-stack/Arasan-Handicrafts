import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { buildWhatsAppUrl } from '../config/site.config';
import { ProductItem } from '../data/products.generated';

@Component({
  selector: 'app-product-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="group relative flex flex-col rounded-2xl border border-gold/45 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_16px_36px_-14px_rgba(215,175,41,0.45)] overflow-hidden"
    >
      <!-- Image container -->
      <div class="relative aspect-square w-full overflow-hidden bg-cream/60">
        <button
          type="button"
          (click)="selectProduct.emit(product())"
          [attr.aria-label]="'View details for ' + product().name"
          class="relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
        >
          @if (!loaded()) {
            <div class="absolute inset-0 skeleton-shimmer" aria-hidden="true"></div>
          }

          <img
            #imgEl
            [src]="imgSrc()"
            [alt]="product().name"
            [width]="product().width"
            [height]="product().height"
            loading="lazy"
            decoding="async"
            (load)="onLoad()"
            (error)="onError()"
            class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            [class.opacity-0]="!loaded()"
            [class.opacity-100]="loaded()"
          />
        </button>

        @if (showCategory() && product().category) {
          <span
            class="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-maroon/92 backdrop-blur-xs px-2.5 py-0.5 text-[11px] font-medium text-gold border border-gold/45"
          >
            {{ product().category }}
          </span>
        }

        <!-- Gold corner tag -->
        <span
          class="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-gold-gradient px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-maroon shadow-xs opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          aria-hidden="true"
        >
          {{ product().featured ? 'Special' : 'Crafted' }}
        </span>

        <!-- Desktop hover slide-up "Enquire" pill from bottom of image -->
        <a
          [href]="whatsappLink()"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden md:inline-flex items-center justify-center gap-1.5 absolute inset-x-3 bottom-3 rounded-xl bg-maroon/95 text-white border border-gold/65 py-2 text-xs font-semibold shadow-md translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gold hover:text-maroon"
        >
          <span>Enquire</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <!-- White label bar & CTA -->
      <div class="flex flex-1 flex-col justify-between p-3.5 sm:p-4 gap-3 bg-white border-t border-gold/25">
        <div>
          <button
            type="button"
            (click)="selectProduct.emit(product())"
            class="text-left w-full group/title cursor-pointer"
          >
            <h3 class="font-display text-lg sm:text-xl font-bold text-maroon leading-snug group-hover/title:text-gold-deep transition-colors">
              {{ product().name }}
            </h3>
            @if (product().nameTa) {
              <p lang="ta" class="text-xs sm:text-sm text-ink-muted mt-0.5 leading-snug">
                {{ product().nameTa }}
              </p>
            }
          </button>

          @if (product().price) {
            <p class="mt-1.5 text-sm font-semibold text-gold-deep">
              {{ product().price }}
            </p>
          }
        </div>

        <a
          [href]="whatsappLink()"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-shine inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-maroon hover:bg-maroon-deep text-white font-semibold text-xs sm:text-sm px-3 py-2.5 shadow-xs transition-colors"
        >
          <svg class="w-4 h-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  readonly product = input.required<ProductItem>();
  readonly showCategory = input<boolean>(true);
  readonly selectProduct = output<ProductItem>();

  private readonly imgEl = viewChild<ElementRef<HTMLImageElement>>('imgEl');

  protected readonly loaded = signal(false);
  protected readonly usedFallback = signal(false);

  constructor() {
    afterNextRender(() => {
      const el = this.imgEl()?.nativeElement;
      if (el && el.complete && el.naturalWidth > 0) {
        this.loaded.set(true);
      }
    });
  }

  protected imgSrc(): string {
    return this.usedFallback() ? this.product().fallbackUrl : this.product().thumbUrl;
  }

  protected onLoad(): void {
    this.loaded.set(true);
  }

  protected onError(): void {
    if (!this.usedFallback() && this.product().fallbackUrl !== this.product().thumbUrl) {
      this.usedFallback.set(true);
    } else {
      this.loaded.set(true);
    }
  }

  protected whatsappLink(): string {
    return buildWhatsAppUrl(
      `Vanakkam Arasan Handicrafts! I would like to enquire about "${this.product().name}".`
    );
  }
}
