import { WeatherIconConfig } from '../../shared/interfaces/weather-icon.interface';

export const WEATHER_CODE_ICON_MAP: Record<number, WeatherIconConfig> = {
  0: { icon: '/images/icon-sunny.webp', alt: 'Clear sky' },

  1: { icon: '/images/icon-overcast.webp', alt: 'Mainly clear' },
  2: { icon: '/images/icon-overcast.webp', alt: 'Partly cloudy' },
  3: { icon: '/images/icon-overcast.webp', alt: 'Overcast' },

  45: { icon: '/images/icon-fog.webp', alt: 'Fog' },
  48: { icon: '/images/icon-fog.webp', alt: 'Rime fog' },

  51: { icon: '/images/icon-drizzle.webp', alt: 'Light drizzle' },
  53: { icon: '/images/icon-drizzle.webp', alt: 'Moderate drizzle' },
  55: { icon: '/images/icon-drizzle.webp', alt: 'Dense drizzle' },

  56: { icon: '/images/icon-drizzle.webp', alt: 'Freezing drizzle' },
  57: {
    icon: '/images/icon-drizzle.webp',
    alt: 'Freezing drizzle (dense)',
  },

  61: { icon: '/images/icon-rain.webp', alt: 'Slight rain' },
  63: { icon: '/images/icon-rain.webp', alt: 'Moderate rain' },
  65: { icon: '/images/icon-rain.webp', alt: 'Heavy rain' },

  66: { icon: '/images/icon-drizzle.webp', alt: 'Freezing rain' },
  67: { icon: '/images/icon-drizzle.webp', alt: 'Freezing rain (heavy)' },

  71: { icon: '/images/icon-snow.webp', alt: 'Light snow' },
  73: { icon: '/images/icon-snow.webp', alt: 'Moderate snow' },
  75: { icon: '/images/icon-snow.webp', alt: 'Heavy snow' },

  77: { icon: '/images/icon-snow.webp', alt: 'Snow grains' },

  80: { icon: '/images/icon-rain.webp', alt: 'Rain showers' },
  81: { icon: '/images/icon-rain.webp', alt: 'Rain showers (moderate)' },
  82: { icon: '/images/icon-storm.webp', alt: 'Rain showers (violent)' },

  85: { icon: '/images/icon-snow.webp', alt: 'Snow showers' },
  86: { icon: '/images/icon-snow.webp', alt: 'Heavy snow showers' },

  95: { icon: '/images/icon-storm.webp', alt: 'Thunderstorm' },

  96: { icon: '/images/icon-storm.webp', alt: 'Thunderstorm with hail' },
  99: {
    icon: '/images/icon-storm.webp',
    alt: 'Thunderstorm with heavy hail',
  },
};
