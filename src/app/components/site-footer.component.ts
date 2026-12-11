import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG, buildMailtoHref, buildTelHref, buildWhatsAppUrl } from '../config/site.config';
import { LotusOrnamentComponent } from './lotus-ornament.component';
import { MandalaDecorComponent } from './mandala-decor.component';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink, LotusOrnamentComponent, MandalaDecorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="relative bg-ivory text-ink border-t border-gold/40 overflow-hidden pb-20 md:pb-0">
      <!-- Subtle mandala watermark -->
      <app-mandala-decor
        tone="gold"
        class="absolute -right-24 -bottom-24 w-80 h-80 opacity-[0.1]"
      />

      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          <!-- Full logo & Brand Tagline -->
          <div class="md:col-span-5 space-y-4">
            <div class="inline-flex items-center gap-4">
              <img
                src="/brand/logo.png"
                alt="Arasan Handicrafts full logo"
                width="748"
                height="1080"
                loading="lazy"
                decoding="async"
                class="h-24 sm:h-28 w-auto object-contain"
              />
              <div>
                <p class="font-display text-2xl font-bold text-maroon">
                  {{ site.businessName }}
                </p>
                <p lang="ta" class="text-sm font-semibold text-gold-deep mt-0.5">
                  {{ site.businessNameTa }}
                </p>
              </div>
            </div>

            <div class="border-l-2 border-gold pl-4 space-y-1">
              <p class="font-display text-xl italic font-bold text-maroon">
                “{{ site.tagline }}”
              </p>
              <p lang="ta" class="text-sm font-medium text-ink-muted">
                “{{ site.taglineTa }}”
              </p>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="md:col-span-3">
            <h2 class="font-display text-lg font-bold text-maroon tracking-wide uppercase">
              Explore
            </h2>
            <ul class="mt-4 space-y-2.5 text-sm">
              <li>
                <a routerLink="/" class="link-underline text-ink-muted hover:text-maroon transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a routerLink="/about" class="link-underline text-ink-muted hover:text-maroon transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a routerLink="/our-craft" class="link-underline text-ink-muted hover:text-maroon transition-colors">
                  Our Craft
                </a>
              </li>
              <li>
                <a routerLink="/contact" class="link-underline text-ink-muted hover:text-maroon transition-colors">
                  Contact &amp; Visit
                </a>
              </li>
            </ul>
          </div>

          <!-- Contact Details -->
          <div class="md:col-span-4 space-y-3 text-sm">
            <h2 class="font-display text-lg font-bold text-maroon tracking-wide uppercase">
              Get in Touch
            </h2>
            <p class="text-ink-muted leading-relaxed">
              <span class="block text-xs uppercase tracking-wider font-semibold text-gold-deep">Address</span>
              {{ site.address }}
            </p>
            <p>
              <span class="block text-xs uppercase tracking-wider font-semibold text-gold-deep">Phone</span>
              <a [href]="telHref" class="link-underline text-ink hover:text-maroon font-medium transition-colors">
                {{ site.phone }}
              </a>
            </p>
            <p>
              <span class="block text-xs uppercase tracking-wider font-semibold text-gold-deep">Email</span>
              <a [href]="mailtoHref" class="link-underline text-ink hover:text-maroon break-all transition-colors">
                {{ site.email }}
              </a>
            </p>
            <div class="pt-2 flex flex-wrap items-center gap-3">
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-shine inline-flex items-center gap-1.5 rounded-full bg-maroon hover:bg-maroon-deep text-white px-4 py-1.5 text-xs font-semibold shadow-xs transition-colors"
              >
                WhatsApp Chat
              </a>
              @if (site.socialLinks.instagram) {
                <a
                  [href]="site.socialLinks.instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-underline text-ink-muted hover:text-maroon text-xs"
                >
                  Instagram
                </a>
              }
              @if (site.socialLinks.facebook) {
                <a
                  [href]="site.socialLinks.facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-underline text-ink-muted hover:text-maroon text-xs"
                >
                  Facebook
                </a>
              }
              @if (site.socialLinks.youtube) {
                <a
                  [href]="site.socialLinks.youtube"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link-underline text-ink-muted hover:text-maroon text-xs"
                >
                  YouTube
                </a>
              }
            </div>
          </div>
        </div>

        <!-- Reference-style centered gold lotus + thin gold lines flanking copyright -->
        <div class="space-y-3 text-center">
          <app-lotus-ornament />
          <div class="flex items-center gap-4 text-xs text-ink-muted">
            <span class="flex-1 h-px bg-gold/65" aria-hidden="true"></span>
            <p class="px-2">
              &copy; {{ currentYear }} {{ site.businessName }}.
            </p>
            <span class="flex-1 h-px bg-gold/65" aria-hidden="true"></span>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly telHref = buildTelHref();
  protected readonly mailtoHref = buildMailtoHref();
  protected readonly whatsappUrl = buildWhatsAppUrl();
}
