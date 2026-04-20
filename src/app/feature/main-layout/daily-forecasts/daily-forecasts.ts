import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../../shared/interfaces/city-coords.interfaces';
import { WEATHER_CODE_ICON_MAP } from '../../utils/weather-code-map';

@Component({
  selector: 'app-daily-forecasts',
  imports: [CommonModule, TranslocoDirective],
  templateUrl: './daily-forecasts.html',
  styleUrl: './daily-forecasts.scss',
})
export class DailyForecasts {
  public actualWeather = input<WeatherApiResponse | null>(null);
  public selectedCity = input<CityCoords | null>(null);

  private readonly translocoService = inject(TranslocoService);

  public currentLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });

  public dailyForecast = computed(() => {
    const daily = this.actualWeather()?.daily;
    if (!daily) return [];

    // Track language changes
    const currentLang = this.currentLang();

    // Map language codes to locale strings
    const localeMap: Record<string, string> = {
      en: 'en-US',
      ru: 'ru-RU',
      ro: 'ro-RO',
    };

    const locale = localeMap[currentLang] || 'en-US';

    return daily.time.map((date, index) => ({
      date,
      formattedDate: new Date(date).toLocaleDateString(locale, {
        weekday: 'short',
        day: '2-digit',
      }),
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      weatherCode: daily.weathercode[index],
      windSpeed: daily.windspeed_10m_max[index],
      iconWeather:
        WEATHER_CODE_ICON_MAP[daily.weathercode[index]]?.icon ??
        '/images/icon-unknown.webp',
    }));
  });
}
