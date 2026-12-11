import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BrandIconName =
  | 'diamond'
  | 'gopuram'
  | 'handshake'
  | 'shield-check'
  | 'craft'
  | 'quality'
  | 'authentic'
  | 'care'
  | 'call'
  | 'whatsapp'
  | 'email'
  | 'visit';

/**
 * Consistent 1.5px stroke custom line icons in brand gold/maroon
 * with scroll draw-in stroke animation and hover micro-motion.
 */
@Component({
  selector: 'app-icon-set',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      class="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('diamond') {
          <path class="svg-draw-line" d="M6 3h12l4 6-10 12L2 9z" />
          <path class="svg-draw-line" d="M2 9h20" />
          <path class="svg-draw-line" d="M12 21 8.5 9 12 3l3.5 6L12 21z" />
        }
        @case ('gopuram') {
          <path class="svg-draw-line" d="M12 2.5v2" />
          <path class="svg-draw-line" d="M9 5h6l1 3H8l1-3z" />
          <path class="svg-draw-line" d="M7 8h10l1.5 4.5H5.5L7 8z" />
          <path class="svg-draw-line" d="M5 12.5h14L20.5 21H3.5L5 12.5z" />
          <path class="svg-draw-line" d="M10 21v-4.5a2 2 0 0 1 4 0V21" />
        }
        @case ('handshake') {
          <path class="svg-draw-line" d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path class="svg-draw-line" d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path class="svg-draw-line" d="m21 3 1 11h-2" />
          <path class="svg-draw-line" d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path class="svg-draw-line" d="M3 4h8" />
        }
        @case ('shield-check') {
          <path class="svg-draw-line" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path class="svg-draw-line" d="m9 12 2 2 4-4" />
        }
        @case ('craft') {
          <path
            class="svg-draw-line"
            d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          />
        }
        @case ('quality') {
          <path
            class="svg-draw-line"
            d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z"
          />
        }
        @case ('authentic') {
          <path class="svg-draw-line" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path class="svg-draw-line" d="m9 12 2 2 4-4" />
        }
        @case ('care') {
          <path
            class="svg-draw-line"
            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
          />
        }
        @case ('call') {
          <path
            class="svg-draw-line"
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
          />
        }
        @case ('whatsapp') {
          <path
            class="svg-draw-line"
            d="M21 11.5a8.5 8.5 0 0 1-12.56 7.46L3 20.5l1.56-5.2A8.5 8.5 0 1 1 21 11.5Z"
          />
          <path
            class="svg-draw-line"
            d="M9.5 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6a6.4 6.4 0 0 0 2.7 2.7l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.5-2.6 0-1.6-.6-3.7-2.6-4.4-4.3-.4-1.1-.2-2 .1-2.5Z"
          />
        }
        @case ('email') {
          <rect class="svg-draw-line" width="20" height="15" x="2" y="4.5" rx="2.2" />
          <path class="svg-draw-line" d="m21.5 6.5-9.5 6-9.5-6" />
        }
        @case ('visit') {
          <path class="svg-draw-line" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        }
      }
    </svg>
  `,
})
export class IconSetComponent {
  readonly name = input.required<BrandIconName>();
}
