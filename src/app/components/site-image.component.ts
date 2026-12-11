import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SITE_IMAGES, SiteImageSlot } from '../data/site-images.generated';
import { MandalaDecorComponent } from './mandala-decor.component';

/**
 * Renders an editorial slot photo from `public/images/site/` using `<picture>` +
 * responsive WebP `srcset` when available, or a built-in maroon-to-gold fallback.
 */
@Component({
  selector: 'app-site-image',
  standalone: true,
  imports: [MandalaDecorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (showRealImage()) {
      @if (srcsetString(); as srcset) {
        <picture class="block h-full w-full">
          <source type="image/webp" [attr.srcset]="srcset" [attr.sizes]="sizes()" />
          <img
            [src]="fallbackImgSrc()"
            [alt]="alt()"
            [width]="entry().width"
            [height]="entry().height"
            [attr.fetchpriority]="priority() ? 'high' : null"
            [attr.loading]="priority() ? 'eager' : 'lazy'"
            decoding="async"
            (error)="onImgError()"
            [class]="imgClass()"
          />
        </picture>
      } @else {
        <img
          [src]="currentSrc()"
          [alt]="alt()"
          [width]="entry().width"
          [height]="entry().height"
          [attr.fetchpriority]="priority() ? 'high' : null"
          [attr.loading]="priority() ? 'eager' : 'lazy'"
          decoding="async"
          (error)="onImgError()"
          [class]="imgClass()"
        />
      }
    } @else {
      <!-- Built-in maroon-to-gold gradient fallback with mandala & umbrella mark -->
      <div
        class="relative h-full w-full overflow-hidden select-none flex items-center justify-center"
        style="background: linear-gradient(135deg, #4A0A15 0%, #6B0F1F 58%, #9A6E12 100%);"
        role="img"
        [attr.aria-label]="alt()"
      >
        <app-mandala-decor
          tone="gold"
          class="absolute inset-0 m-auto w-64 h-64 opacity-25"
        />
        <img
          src="/brand/logo-mark.png"
          alt=""
          aria-hidden="true"
          width="586"
          height="1025"
          class="relative z-10 h-3/5 max-h-48 w-auto object-contain opacity-45 drop-shadow"
        />
        <div
          class="pointer-events-none absolute inset-3 rounded-xl border border-gold/30"
          aria-hidden="true"
        ></div>
      </div>
    }
  `,
})
export class SiteImageComponent {
  readonly slot = input.required<SiteImageSlot>();
  readonly alt = input.required<string>();
  readonly priority = input<boolean>(false);
  readonly sizes = input<string>('100vw');
  readonly fallbackVariant = input<'sky' | 'maroon-gold'>('maroon-gold');
  readonly imgClass = input<string>('h-full w-full object-cover');

  protected readonly entry = computed(() => SITE_IMAGES[this.slot()]);
  private readonly triedFallback = signal(false);
  private readonly loadFailed = signal(false);

  protected readonly showRealImage = computed(
    () => this.entry().exists && !this.loadFailed()
  );

  protected readonly srcsetString = computed(() => {
    if (this.triedFallback()) return '';
    const variants = this.entry().variants;
    if (!variants || variants.length === 0) return '';
    return variants.map((v) => `${v.url} ${v.width}w`).join(', ');
  });

  protected readonly fallbackImgSrc = computed(() => {
    const e = this.entry();
    return e.fallbackUrl ?? e.webpUrl ?? '';
  });

  protected readonly currentSrc = computed(() => {
    const e = this.entry();
    return this.triedFallback() ? e.fallbackUrl ?? '' : e.webpUrl ?? e.fallbackUrl ?? '';
  });

  protected onImgError(): void {
    const e = this.entry();
    if (!this.triedFallback() && e.fallbackUrl && e.fallbackUrl !== e.webpUrl) {
      this.triedFallback.set(true);
    } else {
      this.loadFailed.set(true);
    }
  }
}
