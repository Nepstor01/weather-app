import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./feature/main-layout/weather-main').then((m) => m.WeatherMainComponent)
  }
];
