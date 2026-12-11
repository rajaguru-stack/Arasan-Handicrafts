import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IconSetComponent } from '../../components/icon-set.component';
import { PageBannerComponent } from '../../components/page-banner.component';
import { SectionHeadingComponent } from '../../components/section-heading.component';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppUrl,
} from '../../config/site.config';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    PageBannerComponent,
    SectionHeadingComponent,
    IconSetComponent,
    RevealDirective,
    MagneticDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      @keyframes tick-draw {
        from {
          stroke-dashoffset: 36;
        }
        to {
          stroke-dashoffset: 0;
        }
      }
      .tick-path {
        stroke-dasharray: 36;
        stroke-dashoffset: 36;
        animation: tick-draw 420ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @media (prefers-reduced-motion: reduce) {
        .tick-path {
          stroke-dashoffset: 0 !important;
          animation: none !important;
        }
      }
    `,
  ],
  template: `
    <app-page-banner
      eyebrow="Connect With Us"
      [title]="'Contact ' + site.businessName"
      subtitle="Reach out by phone, WhatsApp, email, or visit us in person."
    />

    <section class="bg-ivory bg-crafted-grain">
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <!-- 4 Tap-Friendly White Contact Cards with Gold Icons -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <!-- Call -->
          <a
            appReveal
            [revealDelay]="0"
            [href]="telHref"
            class="group relative rounded-2xl border border-gold/50 bg-white hover:border-gold hover:ring-2 hover:ring-gold/35 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1"
          >
            <span class="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold rounded-tr-xs" aria-hidden="true"></span>
            <div class="animate-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cream border border-gold/60 text-gold-deep shadow-2xs">
              <app-icon-set name="call" />
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider font-semibold text-gold-deep">Call</p>
              <p class="font-display text-xl font-bold text-maroon mt-0.5">
                {{ site.phone }}
              </p>
            </div>
          </a>

          <!-- WhatsApp -->
          <a
            appReveal
            [revealDelay]="80"
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative rounded-2xl border border-gold/50 bg-white hover:border-gold hover:ring-2 hover:ring-gold/35 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1"
          >
            <span class="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold rounded-tr-xs" aria-hidden="true"></span>
            <div class="animate-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cream border border-gold/60 text-gold-deep shadow-2xs">
              <app-icon-set name="whatsapp" />
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider font-semibold text-gold-deep">WhatsApp</p>
              <p class="font-display text-xl font-bold text-maroon mt-0.5">
                Chat Directly
              </p>
            </div>
          </a>

          <!-- Email -->
          <a
            appReveal
            [revealDelay]="160"
            [href]="mailtoHref"
            class="group relative rounded-2xl border border-gold/50 bg-white hover:border-gold hover:ring-2 hover:ring-gold/35 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1"
          >
            <span class="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold rounded-tr-xs" aria-hidden="true"></span>
            <div class="animate-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cream border border-gold/60 text-gold-deep shadow-2xs">
              <app-icon-set name="email" />
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider font-semibold text-gold-deep">Email</p>
              <p class="font-display text-lg font-bold text-maroon mt-0.5 break-all">
                {{ site.email }}
              </p>
            </div>
          </a>

          <!-- Visit -->
          <div
            appReveal
            [revealDelay]="240"
            class="group relative rounded-2xl border border-gold/50 bg-white hover:border-gold hover:ring-2 hover:ring-gold/35 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300"
          >
            <span class="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold rounded-tr-xs" aria-hidden="true"></span>
            <div class="animate-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cream border border-gold/60 text-gold-deep shadow-2xs">
              <app-icon-set name="visit" />
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider font-semibold text-gold-deep">Visit</p>
              <p class="text-sm font-medium text-ink mt-0.5 leading-snug">
                {{ site.address }}
              </p>
            </div>
          </div>
        </div>

        <!-- Centered Enquiry Form -->
        <div
          appReveal
          [class.animate-shake]="shakeError()"
          class="mx-auto max-w-3xl relative rounded-2xl border border-gold/55 bg-white p-6 sm:p-8 shadow-sm"
        >
            <span class="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-xs" aria-hidden="true"></span>
            <span class="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-maroon rounded-br-xs" aria-hidden="true"></span>

            <app-section-heading
              eyebrow="Direct Message"
              title="Send an Enquiry"
            />
            <p class="text-sm text-ink-muted mt-2 mb-6">
              Submitting opens a prefilled WhatsApp message (with an email fallback below) — no account or login needed.
            </p>

            <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <!-- Name -->
                <div>
                  <div class="relative bg-cream/40 rounded-t-xl border-b-2 border-ink/20">
                    <input
                      id="enquiry-name"
                      type="text"
                      formControlName="name"
                      placeholder=" "
                      class="peer w-full bg-transparent px-3.5 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:outline-hidden"
                    />
                    <label
                      for="enquiry-name"
                      class="pointer-events-none absolute left-3.5 top-2 text-[11px] font-semibold text-maroon transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-maroon"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <span class="pointer-events-none absolute bottom-[-2px] left-0 h-[2px] w-full origin-center scale-x-0 bg-maroon transition-transform duration-300 peer-focus:scale-x-100"></span>
                  </div>
                  @if (showError('name')) {
                    <p class="mt-1 text-xs font-semibold text-maroon" role="alert">
                      Please enter your name (at least 2 characters).
                    </p>
                  }
                </div>

                <!-- Phone -->
                <div>
                  <div class="relative bg-cream/40 rounded-t-xl border-b-2 border-ink/20">
                    <input
                      id="enquiry-phone"
                      type="tel"
                      formControlName="phone"
                      placeholder=" "
                      class="peer w-full bg-transparent px-3.5 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:outline-hidden"
                    />
                    <label
                      for="enquiry-phone"
                      class="pointer-events-none absolute left-3.5 top-2 text-[11px] font-semibold text-maroon transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-maroon"
                    >
                      Phone / WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <span class="pointer-events-none absolute bottom-[-2px] left-0 h-[2px] w-full origin-center scale-x-0 bg-maroon transition-transform duration-300 peer-focus:scale-x-100"></span>
                  </div>
                  @if (showError('phone')) {
                    <p class="mt-1 text-xs font-semibold text-maroon" role="alert">
                      Please enter a valid phone number.
                    </p>
                  }
                </div>
              </div>

              <!-- Product / Interest -->
              <div class="relative bg-cream/40 rounded-t-xl border-b-2 border-ink/20">
                <input
                  id="enquiry-product"
                  type="text"
                  formControlName="product"
                  placeholder=" "
                  class="peer w-full bg-transparent px-3.5 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:outline-hidden"
                />
                <label
                  for="enquiry-product"
                  class="pointer-events-none absolute left-3.5 top-2 text-[11px] font-semibold text-maroon transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-maroon"
                >
                  Product or Interest (optional)
                </label>
                <span class="pointer-events-none absolute bottom-[-2px] left-0 h-[2px] w-full origin-center scale-x-0 bg-maroon transition-transform duration-300 peer-focus:scale-x-100"></span>
              </div>

              <!-- Message -->
              <div>
                <div class="relative bg-cream/40 rounded-t-xl border-b-2 border-ink/20">
                  <textarea
                    id="enquiry-message"
                    rows="4"
                    formControlName="message"
                    placeholder=" "
                    class="peer w-full bg-transparent px-3.5 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:outline-hidden"
                  ></textarea>
                  <label
                    for="enquiry-message"
                    class="pointer-events-none absolute left-3.5 top-2 text-[11px] font-semibold text-maroon transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-maroon"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <span class="pointer-events-none absolute bottom-[-2px] left-0 h-[2px] w-full origin-center scale-x-0 bg-maroon transition-transform duration-300 peer-focus:scale-x-100"></span>
                </div>
                @if (showError('message')) {
                  <p class="mt-1 text-xs font-semibold text-maroon" role="alert">
                    Please add a short message (at least 5 characters).
                  </p>
                }
              </div>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  appMagnetic
                  type="submit"
                  class="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-maroon hover:bg-maroon-deep text-white font-semibold text-sm px-6 py-3 shadow-xs cursor-pointer transition-colors"
                >
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  appMagnetic
                  type="button"
                  (click)="sendByEmail()"
                  class="inline-flex items-center justify-center rounded-full border-2 border-maroon bg-white hover:bg-gold hover:border-gold text-maroon font-semibold text-sm px-5 py-2.5 cursor-pointer transition-colors"
                >
                  Send by Email
                </button>
              </div>
            </form>

            @if (preparedLinks(); as links) {
              <div
                class="mt-5 rounded-2xl border border-gold bg-cream p-4 text-sm flex items-start gap-3 shadow-xs"
                role="status"
              >
                <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gold shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-maroon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path class="tick-path" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div class="space-y-1.5">
                  <p class="font-semibold text-maroon">
                    Your enquiry message is ready!
                  </p>
                  <p class="text-xs text-ink-muted">
                    If WhatsApp did not open automatically, use one of the direct links below:
                  </p>
                  <div class="flex flex-wrap gap-4 pt-1">
                    <a
                      [href]="links.whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="link-underline text-xs font-semibold text-maroon"
                    >
                      Open WhatsApp Message
                    </a>
                    <a
                      [href]="links.mailto"
                      class="link-underline text-xs font-semibold text-gold-deep"
                    >
                      Send by Email Instead
                    </a>
                  </div>
                </div>
              </div>
            }
        </div>
      </div>
    </section>
  `,
})
export class ContactPageComponent {
  private readonly seo = inject(SeoService);
  private readonly fb = inject(FormBuilder);

  protected readonly site = SITE_CONFIG;
  protected readonly telHref = buildTelHref();
  protected readonly mailtoHref = buildMailtoHref();
  protected readonly whatsappUrl = buildWhatsAppUrl();

  protected readonly submitted = signal(false);
  protected readonly shakeError = signal(false);
  protected readonly preparedLinks = signal<{ whatsapp: string; mailto: string } | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{6,20}$/)]],
    product: [''],
    message: ['', [Validators.required, Validators.minLength(5)]],
  });

  constructor() {
    this.seo.update({
      title: 'Contact Us',
      description:
        'Call, message on WhatsApp, email, or send an enquiry to Arasan Handicrafts.',
    });
  }

  protected showError(field: 'name' | 'phone' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  private triggerShake(): void {
    this.shakeError.set(false);
    queueMicrotask(() => {
      this.shakeError.set(true);
      setTimeout(() => this.shakeError.set(false), 420);
    });
  }

  private buildEnquiryBody(): string {
    const { name, phone, product, message } = this.form.getRawValue();
    return [
      `Vanakkam ${this.site.businessName}!`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      product.trim() ? `Product / Interest: ${product.trim()}` : '',
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  protected onSubmit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.triggerShake();
      return;
    }

    const body = this.buildEnquiryBody();
    const whatsapp = buildWhatsAppUrl(body);
    const mailto = buildMailtoHref(`Enquiry from ${this.form.controls.name.value.trim()}`, body);

    this.preparedLinks.set({ whatsapp, mailto });
    window.open(whatsapp, '_blank', 'noopener,noreferrer');
  }

  protected sendByEmail(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.triggerShake();
      return;
    }

    const body = this.buildEnquiryBody();
    const whatsapp = buildWhatsAppUrl(body);
    const mailto = buildMailtoHref(`Enquiry from ${this.form.controls.name.value.trim()}`, body);

    this.preparedLinks.set({ whatsapp, mailto });
    window.location.href = mailto;
  }
}
