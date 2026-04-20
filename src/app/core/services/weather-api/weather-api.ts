import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, switchMap } from 'rxjs';
import { environments } from '../../../../environments/environment';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../../shared/interfaces/city-coords.interfaces';
import { EventsBusService } from '../events-bus.service';

@Injectable({
  providedIn: 'root',
})
export class WeatherApi {
  private http = inject(HttpClient);
  private eventsBusService = inject(EventsBusService);

  private detectLanguage(text: string): string {
    // If text contains Cyrillic characters — use Russian, otherwise English
    return /[а-яёА-ЯЁ]/.test(text) ? 'ru' : 'en';
  }

  public getCoordsByCity(city: string): Observable<CityCoords[] | null> {
    const language = this.detectLanguage(city);

    return this.http
      .get<CityCoords[]>(`${environments.country_api}`, {
        params: {
          name: city,
          language,
          format: 'json',
        },
      })
      .pipe(map((response: any) => response.results as CityCoords[]));
  }

  public getWeatherByCoords(
    latitude: number,
    longitude: number,
    temperatureUnit?: string,
    precipitationUnit?: string,
    windSpeedUnit?: string,
  ): Observable<WeatherApiResponse> {
    const url = 'https://api.open-meteo.com/v1/forecast';

    return this.eventsBusService.unitsSettings$.pipe(
      switchMap(units => {
        console.log(units);

        let params = new HttpParams()
          .set('latitude', units.latitude?.toString() ?? '')
          .set('longitude', units.longitude?.toString() ?? '')
          .set(
            'current',
            'relative_humidity_2m,temperature_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
          )
          .set(
            'hourly',
            'temperature_2m,relative_humidity_2m,precipitation,weathercode,windspeed_10m',
          )
          .set(
            'daily',
            'temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_mean,apparent_temperature_min,precipitation_sum,weathercode,windspeed_10m_max',
          )
          .set('timezone', 'auto');

        if (latitude) {
          params = params.set('latitude', latitude.toString());
        } else if (units?.latitude) {
          params = params.set('latitude', units.latitude?.toString() ?? '');
        }

        if (longitude) {
          params = params.set('longitude', longitude.toString());
        } else if (units?.longitude) {
          params = params.set('longitude', units.longitude?.toString() ?? '');
        }

        if (temperatureUnit) {
          params = params.set('temperature_unit', temperatureUnit);
        } else if (units?.temperature_unit) {
          params = params.set('temperature_unit', units.temperature_unit);
        }

        if (precipitationUnit) {
          params = params.set('precipitation_unit', precipitationUnit);
        } else if (units?.precipitation_unit) {
          params = params.set('precipitation_unit', units.precipitation_unit);
        }

        if (windSpeedUnit) {
          params = params.set('wind_speed_unit', windSpeedUnit);
        } else if (units?.wind_speed_unit) {
          params = params.set('wind_speed_unit', units.wind_speed_unit);
        }

        return this.http.get<WeatherApiResponse>(url, { params });
      }),
    );
  }

  public getHourlyWeatherByCoords(
    startDate: string,
    endDate: string,
    latitude?: string,
    longitude?: string,
    temperatureUnit: string | null = null,
    precipitationUnit: string | null = null,
    windSpeedUnit: string | null = null,
  ): Observable<WeatherApiResponse> {
    const url = 'https://api.open-meteo.com/v1/forecast';

    let params = new HttpParams()
      .set('start_date', startDate)
      .set('end_date', endDate)
      .set(
        'hourly',
        ['temperature_2m', 'weathercode', 'windspeed_10m'].join(','),
      )
      .set('timezone', 'auto');

    if (latitude) {
      params = params.set('latitude', latitude);
    }

    if (longitude) {
      params = params.set('longitude', longitude);
    }

    if (temperatureUnit) {
      params = params.set('temperature_unit', temperatureUnit);
    }

    if (precipitationUnit) {
      params = params.set('precipitation_unit', precipitationUnit);
    }

    if (windSpeedUnit) {
      params = params.set('wind_speed_unit', windSpeedUnit);
    }

    return this.http.get<WeatherApiResponse>(url, { params });
  }
}
