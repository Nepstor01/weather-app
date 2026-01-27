// export interface CityCoords {
//   name: string;
//   address: {
//     city?: string;
//   };
//   display_name: string;
//   addresstype: string;
//   lat: number;
//   lon: number;
//   displayName: string;
//   type: string;
// }
export interface CityCoords {
  admin1: string;
  admin1_id: number;
  country: string;
  country_code: string;
  country_id: number;
  elevation: number;
  feature_code: string;
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  timezone: string;
}

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current: CurrentWeather;
  current_weather_units: CurrentWeatherUnits;
  current_units: CurrentWeatherUnits;
  hourly_units: HourlyUnits;
  hourly: HourlyWeather;
  daily_units: DailyUnits;
  daily: DailyWeather;
}
export interface CurrentWeatherUnits {
  temperature: string;
  weathercode: string;
  apparent_temperature: string;
  cloud_cover: string;
  interval: string;
  is_day: string;
  precipitation: string;
  pressure_msl: string;
  rain: string;
  relative_humidity_2m: string;
  showers: string;
  snowfall: string;
  surface_pressure: string;
  temperature_2m: string;
  time: string;
  weather_code: string;
  wind_direction_10m: string;
  wind_gusts_10m: string;
  wind_speed_10m: string;
}

// export interface CurrentWeather {
//   time: string; // ISO string
//   interval: number;
//   temperature: number;
//   windspeed: number;
//   winddirection: number;
//   is_day: number; // 0 | 1
//   weathercode: number;
// }

export interface HourlyUnits {
  time: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  precipitation: string;
  weathercode: string;
  windspeed_10m: string;
}

export interface HourlyWeather {
  time: string[]; // ISO strings
  temperature_2m: number[];
  relative_humidity_2m: number[];
  precipitation: number[];
  weathercode: number[];
  windspeed_10m: number[];
}
export interface DailyUnits {
  time: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  precipitation_sum: string;
  weathercode: string;
  windspeed_10m_max: string;
}

export interface DailyWeather {
  time: string[]; // YYYY-MM-DD
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_mean: number[];
  apparent_temperature_max: number[];
  apparent_temperature_min: number[];
  precipitation_sum: number[];
  weathercode: number[];
  windspeed_10m_max: number[];
}

export interface CurrentWeather {
  time: string;
  interval: number;
  relative_humidity_2m: number;
  temperature_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: ApiNumber;
  showers: ApiNumber;
  snowfall: ApiNumber;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  surface_pressure: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: ApiNumber;
}
export type ApiNumber =
  | number
  | {
      source: string;
      parsedValue: number;
    };
