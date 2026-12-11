import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePageComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPageComponent),
  },
  {
    path: 'our-craft',
    loadComponent: () =>
      import('./pages/our-specials/our-specials.page').then((m) => m.OurSpecialsPageComponent),
  },
  {
    path: 'our-specials',
    redirectTo: 'our-craft',
    pathMatch: 'full',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.page').then((m) => m.ContactPageComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
