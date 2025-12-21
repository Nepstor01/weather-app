import {Component} from '@angular/core';
import {RouterModule} from '@angular/router';
import {Header} from '../header/header';
import {ActualWeather} from './actual-weather/actual-weather';
import {DailyForecasts} from './daily-forecasts/daily-forecasts';
import {Search} from '../search/search';

@Component({
  selector: 'app-weather-main',
  imports: [Header, RouterModule, ActualWeather, DailyForecasts, Search],
  templateUrl: './weather-main.html',
  styleUrl: './weather-main.scss'
})
export class WeatherMainComponent {
}
