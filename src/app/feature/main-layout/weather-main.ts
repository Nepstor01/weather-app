import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Header } from '../header/header';
import { Search } from '../search/search';
import { ActualWeather } from './actual-weather/actual-weather';
import { DailyForecasts } from './daily-forecasts/daily-forecasts';
import { SideWeatherBar } from './side-weather-bar/side-weather-bar';

@Component({
  selector: 'app-weather-main',
  imports: [
    Header,
    RouterModule,
    ActualWeather,
    DailyForecasts,
    Search,
    SideWeatherBar,
    TranslocoDirective,
  ],
  templateUrl: './weather-main.html',
  styleUrl: './weather-main.scss',
})
export class WeatherMainComponent {
  public currentWeather = signal<any>(null);
  public selectedCity = signal<any>(null);
  public hourlyWeather = signal<any>(null);
  public hasSearched = signal<boolean>(false);
  public isLoading = signal<boolean>(false);

  public updateWeatherInfo(event: any) {
    this.hasSearched.set(true);
    this.currentWeather.set(event);
  }

  public updateHourlyWeather(event: any) {}
}
