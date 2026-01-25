import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../../shared/interfaces/city-coords.interfaces';
import { WEATHER_CODE_ICON_MAP } from '../../utils/weather-code-map';

@Component({
  selector: 'app-daily-forecasts',
  imports: [CommonModule],
  templateUrl: './daily-forecasts.html',
  styleUrl: './daily-forecasts.scss',
})
export class DailyForecasts {
  public actualWeather = input<WeatherApiResponse | null>(null);
  public selectedCity = input<CityCoords | null>(null);

  public get dailyForecast() {
    const daily = this.actualWeather()?.daily;

    if (!daily) return [];

    return daily.time.map((date, index) => ({
      date,
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      weatherCode: daily.weathercode[index],
      windSpeed: daily.windspeed_10m_max[index],
      iconWeather:
        WEATHER_CODE_ICON_MAP[daily.weathercode[index]]?.icon ??
        '/images/icon-unknown.webp',
    }));
  }
}
