import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../../shared/interfaces/city-coords.interfaces';
import { WEATHER_CODE_ICON_MAP } from '../../utils/weather-code-map';

@Component({
  selector: 'app-actual-weather',
  imports: [CommonModule, TranslocoDirective],
  templateUrl: './actual-weather.html',
  styleUrl: './actual-weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActualWeather {
  protected readonly location = location;

  public actualWeather = input<WeatherApiResponse | null>(null);
  public selectedCity = input<CityCoords | null>(null);

  get weatherIcon() {
    console.log(this.actualWeather());

    const code = this.actualWeather()?.current.weather_code;
    return (
      WEATHER_CODE_ICON_MAP[code ?? -1] ?? {
        icon: '/images/icon-unknown.webp',
        alt: 'Unknown weather',
      }
    );
  }
}
