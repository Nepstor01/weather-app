import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  output,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  AutoCompleteModule,
  AutoCompleteSelectEvent,
} from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  switchMap,
} from 'rxjs';
import { WeatherApi } from '../../core/services/weather-api/weather-api';
import {
  CityCoords,
  WeatherApiResponse,
} from '../../shared/interfaces/city-coords.interfaces';

@Component({
  selector: 'app-search',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    AutoCompleteModule,
    IconField,
    InputIcon,
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search implements OnInit {
  public searchTermForm!: FormGroup;
  public cities = signal<CityCoords[] | null>(null);
  public weatherData = output<WeatherApiResponse | null>();
  public selectedCity = output<CityCoords | null>();

  // DI
  private readonly weatherService = inject(WeatherApi);

  ngOnInit(): void {
    this.searchTermForm = new FormGroup({
      searchTerm: new FormControl(''),
    });

    const searchControl = this.searchTermForm.get('searchTerm')!;

    searchControl.valueChanges
      .pipe(
        filter(value => typeof value === 'string'),
        map(value => value.trim()),
        filter(value => value.length >= 2),
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(value => this.weatherService.getCoordsByCity(value)),
      )
      .subscribe(cities => {
        this.cities.set(cities ?? []);
      });
  }

  public submitForm(): void {
    const searchTerm = this.searchTermForm.get('searchTerm')?.value;

    this.weatherService.getCoordsByCity(searchTerm).subscribe(result => {
      this.cities.set(result);
    });
  }

  public onSelectionChange(city: AutoCompleteSelectEvent): void {
    console.log('Selected city:', city);
    this.selectedCity.emit(city.value);

    this.weatherService
      .getWeatherByCoords(city.value.latitude, city.value.longitude)
      .subscribe(res => {
        this.weatherData.emit(res);
      });
  }

  public search(event: { query: string }) {
    const value = event.query?.trim();

    if (!value || value.length < 2) {
      this.cities.set([]);
      return;
    }

    this.weatherService.getCoordsByCity(value).subscribe(res => {
      this.cities.set(res ?? []);
    });
  }
}
