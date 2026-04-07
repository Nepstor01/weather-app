import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { SelectModule } from 'primeng/select';
import { of, switchMap, withLatestFrom } from 'rxjs';
import { EventsBusService } from '../../../core/services/events-bus.service';
import { WeatherApi } from '../../../core/services/weather-api/weather-api';
import { WeatherApiResponse } from '../../../shared/interfaces/city-coords.interfaces';
import { WEATHER_CODE_ICON_MAP } from '../../utils/weather-code-map';
@Component({
  selector: 'app-side-weather-bar',
  imports: [
    CommonModule,
    SelectModule,
    ReactiveFormsModule,
    TranslocoDirective,
  ],
  templateUrl: './side-weather-bar.html',
  styleUrl: './side-weather-bar.scss',
})
export class SideWeatherBar {
  public actualWeather = input<WeatherApiResponse | null>(null);
  // DI
  private readonly eventsBusService = inject(EventsBusService);
  private readonly translocoService = inject(TranslocoService);
  private readonly weatherService = inject(WeatherApi);

  public selectedDayControl = new FormControl<string | null>(null);
  public selectedDayHourly = signal<WeatherApiResponse | null>(null);

  public currentLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });

  // Effect: Set first day only on initial load
  private effectSetFirstDay = effect(
    () => {
      if (!this.actualWeather()) return;

      const days = this.weekDays();
      if (!days?.length) return;

      // Only set first day if no day is selected yet
      if (this.selectedDayControl.value === null) {
        console.log('Setting initial day to:', days[0].date);
        this.selectedDayControl.setValue(days[0].date);
      }
    },
    { allowSignalWrites: true },
  );

  // Effect: Reload data when units change for currently selected day
  private effectReloadOnUnitsChange = effect(
    () => {
      // Track both actualWeather and weekDays to react to units changes
      const weather = this.actualWeather();
      const days = this.weekDays();

      if (!weather || !days?.length) return;

      const selectedDay = this.selectedDayControl.value;
      if (!selectedDay) return;

      console.log('Reloading data for selected day:', selectedDay);

      // Reload hourly data for the currently selected day with current units
      of(selectedDay)
        .pipe(
          withLatestFrom(this.eventsBusService.unitsSettings$),
          switchMap(([day, units]) =>
            this.weatherService.getHourlyWeatherByCoords(
              day,
              day,
              weather.latitude.toString(),
              weather.longitude.toString(),
              units.temperature_unit,
              units.precipitation_unit,
              units.wind_speed_unit,
            ),
          ),
        )
        .subscribe(data => {
          this.selectedDayHourly.set(data);
        });
    },
    { allowSignalWrites: true },
  );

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

  public weekDays = computed(() => {
    const daily = this.actualWeather()?.daily;
    if (!daily) return [];

    // Track language changes to update day names
    const currentLang = this.currentLang();

    // Map language codes to locale strings
    const localeMap: Record<string, string> = {
      en: 'en-US',
      ru: 'ru-RU',
      ro: 'ro-RO',
    };

    const locale = localeMap[currentLang] || 'en-US';

    console.log('WeekDays Runs with locale:', locale);

    return daily.time.map(date => ({
      date,
      label: new Date(date).toLocaleDateString(locale, {
        weekday: 'long',
      }),
    }));
  });

  public onDayChange(event: any) {
    console.log('Selected day:', this.actualWeather());
    if (!this.actualWeather()) return;

    if (event.value === null) return;

    this.selectedDayControl.setValue(event.value);

    of(event.value)
      .pipe(
        withLatestFrom(this.eventsBusService.unitsSettings$),
        switchMap(([selectedDay, units]) =>
          this.weatherService.getHourlyWeatherByCoords(
            selectedDay,
            selectedDay,
            this.actualWeather()?.latitude.toString(),
            this.actualWeather()?.longitude.toString(),
            units.temperature_unit,
            units.precipitation_unit,
            units.wind_speed_unit,
          ),
        ),
      )
      .subscribe(data => {
        this.selectedDayHourly.set(data);
      });
  }
}
