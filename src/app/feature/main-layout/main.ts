import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from '../header/header';
import { ActualWeather } from './actual-weather/actual-weather';
import { DailyForecasts } from './daily-forecasts/daily-forecasts';

@Component({
  selector: 'app-main',
  imports: [Header, RouterModule, ActualWeather, DailyForecasts],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {}
