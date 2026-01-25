import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { WeatherApi } from '../../../core/services/weather-api/weather-api';
import { WeatherApiResponse } from '../../../shared/interfaces/city-coords.interfaces';
import { WEATHER_CODE_ICON_MAP } from '../../utils/weather-code-map';
@Component({
  selector: 'app-side-weather-bar',
  imports: [CommonModule, SelectModule, ReactiveFormsModule],
  templateUrl: './side-weather-bar.html',
  styleUrl: './side-weather-bar.scss',
})
export class SideWeatherBar {
  public actualWeather = input<WeatherApiResponse | null>(null);
  public selectedDayControl = new FormControl<string | null>(null);

  public selectedDayHourly = signal<WeatherApiResponse | null>(null);

  private readonly weatherService = inject(WeatherApi);

  private effectWeather = effect(() => {
    const days = this.weekDays;
    if (!days?.length) return;

    this.selectedDayControl.setValue(days[0].date, { emitEvent: false });
  });

  public hourlyUpdatedForecast = computed(() => {
    const hourly =
      this.selectedDayHourly()?.hourly ?? this.actualWeather()?.hourly;

    if (!hourly) return [];

    const today = hourly.time[0].slice(0, 10);

    return hourly.time
      .map((time, index) => ({
        time,
        temp: hourly.temperature_2m[index],
        weatherCode: hourly.weathercode[index],
        windSpeed: hourly.windspeed_10m[index],
        iconWeather:
          WEATHER_CODE_ICON_MAP[hourly.weathercode[index]]?.icon ??
          '/images/icon-unknown.webp',
      }))
      .filter(item => item.time.startsWith(today));
  });

  get weekDays() {
    const daily = this.actualWeather()?.daily;
    if (!daily) return [];

    return daily.time.map(date => ({
      date,
      label: new Date(date).toLocaleDateString('en-EN', {
        weekday: 'long',
      }),
    }));
  }

  public onDayChange(event: any) {
    console.log('Selected day:', event.value);

    if (event.value === null) return;

    this.weatherService
      .getHourlyWeatherByCoords(
        event.value,
        event.value,
        this.actualWeather()?.latitude?.toString(),
        this.actualWeather()?.longitude?.toString(),
      )
      .subscribe(data => {
        console.log('Hourly weather for selected day:', data);
        this.selectedDayHourly.set(data);
      });
  }
}
