import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./feature/main-layout/main').then((m) => m.Main),
  },
];
