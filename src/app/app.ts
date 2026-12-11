import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloatingWhatsappComponent } from './components/floating-whatsapp.component';
import { MobileTabBarComponent } from './components/mobile-tab-bar.component';
import { ScrollProgressComponent } from './components/scroll-progress.component';
import { SiteFooterComponent } from './components/site-footer.component';
import { SiteHeaderComponent } from './components/site-header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ScrollProgressComponent,
    SiteHeaderComponent,
    SiteFooterComponent,
    MobileTabBarComponent,
    FloatingWhatsappComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
