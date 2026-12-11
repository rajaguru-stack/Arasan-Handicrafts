import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Centered gold lotus motif used in the heritage footer.
 */
@Component({
  selector: 'app-lotus-ornament',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      class="w-9 h-9 text-gold mx-auto"
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M20 4 C23.5 10.5 23.5 17 20 22 C16.5 17 16.5 10.5 20 4 Z" fill="currentColor" fill-opacity="0.16" />
      <path d="M20 22 C15 20 10.5 15.5 9.5 8.5 C14.5 10.5 17.8 15 20 22 Z" />
      <path d="M20 22 C25 20 29.5 15.5 30.5 8.5 C25.5 10.5 22.2 15 20 22 Z" />
      <path d="M20 22 C12.5 22 6.5 19 4 14 C9 15 14 18 20 22 Z" />
      <path d="M20 22 C27.5 22 33.5 19 36 14 C31 15 26 18 20 22 Z" />
      <path d="M12 26 H28" />
    </svg>
  `,
})
export class LotusOrnamentComponent {}
