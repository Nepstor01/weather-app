import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environments } from '../../../../environments/environment';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../../shared/interfaces/city-coords.interfaces';

@Injectable({
  providedIn: 'root',
})
export class WeatherApi {
  private http = inject(HttpClient);
  // For other API MOCKED in ENV FILE
  // public getCoordsByCity(city: string): Observable<CityCoords[] | null> {
  //   return this.http.get<CityCoords[]>(`${environments.country_api}`, {
  //     params: {
  //       city: city,
  //       format: 'json',
  //       addressdetails: '1',
  //       limit: '100',
  //     },
  //     headers: {
  //       'User-Agent': 'weather/1.0',
  //     },
  //   });
  // }
  public getCoordsByCity(city: string): Observable<CityCoords[] | null> {
    return this.http
      .get<CityCoords[]>(`${environments.country_api}`, {
        params: {
          name: city,
          language: 'ru',
          format: 'json',
        },
      })
      .pipe(map((response: any) => response.results as CityCoords[]));
  }

  public getWeatherByCoords(
    latitude: string,
    longitude: string,
  ): Observable<WeatherApiResponse> {
    const url = 'https://api.open-meteo.com/v1/forecast';

    return this.http.get<WeatherApiResponse>(url, {
      params: {
        latitude: latitude,
        longitude: longitude,
        current:
          'relative_humidity_2m,temperature_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
        hourly:
          'temperature_2m,relative_humidity_2m,precipitation,weathercode,windspeed_10m',
        daily:
          'temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_mean,apparent_temperature_min,precipitation_sum,weathercode,windspeed_10m_max',
        // current_weather: 'true',
        // past_days: 1,
        // forecast_days: 1,
        timezone: 'auto',
        // wind_speed_unit: 'ms',
        // temperature_unit: 'fahrenheit',
        // precipitation_unit: 'inch',
      },
    });
  }

  public getHourlyWeatherByCoords(
    starrDate: string,
    endDate: string,
    latitude?: string,
    longitude?: string,
  ): Observable<WeatherApiResponse> {
    const url = 'https://api.open-meteo.com/v1/forecast';

    return this.http.get<WeatherApiResponse>(url, {
      params: {
        latitude: latitude ?? '',
        longitude: longitude ?? '',
        start_date: starrDate,
        end_date: endDate,
        hourly: ['temperature_2m', 'weathercode', 'windspeed_10m'].join(','),
        timezone: 'auto',
      },
    });
  }
}
