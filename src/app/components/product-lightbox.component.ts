import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { buildWhatsAppUrl } from '../config/site.config';
import { ProductItem } from '../data/products.generated';

@Component({
  selector: 'app-product-lightbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      @keyframes lightbox-in {
        from {
          opacity: 0;
          transform: scale(0.95) translateY(8px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }
      @keyframes slide-swap {
        from {
          opacity: 0.2;
          transform: scale(0.985);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      .lightbox-dialog {
        animation: lightbox-in 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .lightbox-media {
        animation: slide-swap 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (prefers-reduced-motion: reduce) {
        .lightbox-dialog,
        .lightbox-media {
          animation: none !important;
        }
      }
    `,
  ],
  host: {
    '(document:keydown)': 'onKeyDown($event)',
  },
  template: `
    @if (product(); as item) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-maroon-deep/85 backdrop-blur-md"
        (click)="onBackdropClick($event)"
      >
        <div
          #dialogEl
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="'lightbox-title-' + item.id"
          class="lightbox-dialog relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gold/65 bg-white shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <!-- Close button -->
          <button
            #closeBtn
            type="button"
            (click)="closed.emit()"
            aria-label="Close product preview"
            class="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-maroon text-white hover:bg-gold hover:text-maroon transition-colors cursor-pointer"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <!-- Large Image Pane -->
          <div
            class="md:col-span-7 relative bg-ivory flex items-center justify-center min-h-64 sm:min-h-80 touch-pan-y"
            (touchstart)="onTouchStart($event)"
            (touchend)="onTouchEnd($event)"
          >
            <img
              [src]="usedFallback() ? item.fallbackUrl : item.imageUrl"
              [alt]="item.name"
              (error)="onImgError(item)"
              class="lightbox-media w-full h-full max-h-[60vh] md:max-h-[82vh] object-contain p-3 sm:p-5"
            />

            @if (hasMultiple()) {
              <button
                type="button"
                (click)="previous.emit()"
                aria-label="Previous product"
                class="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-gold text-maroon border border-gold/70 shadow-md cursor-pointer transition-colors"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                (click)="next.emit()"
                aria-label="Next product"
                class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-gold text-maroon border border-gold/70 shadow-md cursor-pointer transition-colors"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            }
          </div>

          <!-- Details Pane -->
          <div class="md:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5 bg-white">
            <div class="space-y-3 pr-8 md:pr-6">
              @if (item.category) {
                <span class="inline-flex items-center rounded-full bg-cream border border-gold/65 px-3 py-0.5 text-xs font-semibold text-maroon">
                  {{ item.category }}
                </span>
              }

              <h2
                [id]="'lightbox-title-' + item.id"
                class="font-display text-2xl sm:text-3xl font-bold text-maroon leading-tight"
              >
                {{ item.name }}
              </h2>

              @if (item.nameTa) {
                <p lang="ta" class="text-base font-medium text-gold-deep">
                  {{ item.nameTa }}
                </p>
              }

              @if (item.price) {
                <p class="text-lg font-bold text-gold-deep">
                  {{ item.price }}
                </p>
              }

              <p class="text-sm sm:text-base text-ink-muted leading-relaxed pt-1">
                {{
                  item.description ||
                    'Handcrafted piece from Arasan Handicrafts. Enquire on WhatsApp for dimensions, finish options, and current availability.'
                }}
              </p>
            </div>

            <div class="space-y-3 pt-4 border-t border-gold/35">
              <a
                [href]="whatsappLink(item)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-shine inline-flex items-center justify-center gap-2 w-full rounded-xl bg-maroon hover:bg-maroon-deep text-white font-semibold px-4 py-3 shadow-sm transition-colors"
              >
                <span>Enquire on WhatsApp</span>
              </a>

              @if (hasMultiple()) {
                <div class="flex items-center justify-between text-xs text-ink-muted pt-1">
                  <button
                    type="button"
                    (click)="previous.emit()"
                    class="px-2.5 py-1.5 rounded-lg border border-gold/55 hover:bg-cream transition-colors cursor-pointer"
                  >
                    &larr; Previous
                  </button>
                  <span>Swipe, arrow keys, or Esc</span>
                  <button
                    type="button"
                    (click)="next.emit()"
                    class="px-2.5 py-1.5 rounded-lg border border-gold/55 hover:bg-cream transition-colors cursor-pointer"
                  >
                    Next &rarr;
                  </button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProductLightboxComponent {
  readonly product = input<ProductItem | null>(null);
  readonly hasMultiple = input<boolean>(false);

  readonly closed = output<void>();
  readonly previous = output<void>();
  readonly next = output<void>();

  private readonly doc = inject(DOCUMENT);
  private readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialogEl');
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  protected readonly usedFallback = signal(false);
  private previousFocus: HTMLElement | null = null;
  private touchStartX = 0;
  private touchStartY = 0;

  constructor() {
    effect((onCleanup) => {
      const current = this.product();
      this.usedFallback.set(false);

      if (current) {
        this.previousFocus = this.doc.activeElement as HTMLElement | null;
        this.doc.body.style.overflow = 'hidden';

        queueMicrotask(() => {
          this.closeBtn()?.nativeElement.focus();
        });

        onCleanup(() => {
          this.doc.body.style.overflow = '';
          this.previousFocus?.focus?.();
        });
      }
    });
  }

  protected onImgError(item: ProductItem): void {
    if (!this.usedFallback() && item.fallbackUrl !== item.imageUrl) {
      this.usedFallback.set(true);
    }
  }

  protected onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    if (!touch) return;
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (!this.hasMultiple()) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - this.touchStartX;
    const dy = touch.clientY - this.touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) this.previous.emit();
      else this.next.emit();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (!this.product()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closed.emit();
      return;
    }

    if (this.hasMultiple() && event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous.emit();
      return;
    }

    if (this.hasMultiple() && event.key === 'ArrowRight') {
      event.preventDefault();
      this.next.emit();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  private trapFocus(event: KeyboardEvent): void {
    const dialog = this.dialogEl()?.nativeElement;
    if (!dialog) return;

    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.doc.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  protected whatsappLink(item: ProductItem): string {
    return buildWhatsAppUrl(
      `Vanakkam Arasan Handicrafts! I would like to enquire about "${item.name}".`
    );
  }
}
