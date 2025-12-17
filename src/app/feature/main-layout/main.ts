import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TuiButton, TuiExpand } from '@taiga-ui/core';
import { TuiAccordion } from '@taiga-ui/kit/components/accordion';
import { Header } from '../header/header';
import { ActualWeather } from './actual-weather/actual-weather';
import { DailyForecasts } from './daily-forecasts/daily-forecasts';

@Component({
  selector: 'app-main',
  imports: [
    NgFor,
    Header,
    RouterModule,
    ActualWeather,
    DailyForecasts,
    TuiAccordion,
    TuiExpand,
    TuiButton,
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {}
