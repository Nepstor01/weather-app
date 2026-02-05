import { Component, inject, input } from '@angular/core';
import { WeatherApi } from '../../core/services/weather-api/weather-api';
import { CityCoords } from '../../shared/interfaces/city-coords.interfaces';
import { Units } from '../units/units';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  imports: [Units],
})
export class Header {
  public selectedCity = input<CityCoords>();

  // DI
  private readonly weatherApi = inject(WeatherApi);

  public getLocal = () => {
    return localStorage.getItem('local');
  };

  ngOnInit() {}

  public updateWeatherSettings(unit: string): void {
    console.log('Header: Weather settings updated', unit);
  }
}
