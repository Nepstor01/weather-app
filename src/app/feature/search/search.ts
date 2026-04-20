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
import { TranslocoDirective } from '@jsverse/transloco';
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
    TranslocoDirective,
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search implements OnInit {
  public searchTermForm!: FormGroup;
  public cities = signal<CityCoords[] | null>(null);
  public weatherData = output<WeatherApiResponse | null>();
  public publishSelectedCity = output<CityCoords | null>();

  private selectedCity = signal<CityCoords | null>(null);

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
    // If city was selected from dropdown — use it directly
    if (this.selectedCity()) {
      this.fetchWeather(this.selectedCity() as CityCoords);
      return;
    }

    // Otherwise search by typed text and use first result
    const typedValue = this.searchTermForm.get('searchTerm')?.value;
    const query = typeof typedValue === 'string' ? typedValue.trim() : (typedValue as CityCoords)?.name?.trim();

    if (!query || query.length < 2) return;

    this.weatherService.getCoordsByCity(query).subscribe(cities => {
      const first = cities?.[0];
      if (first) {
        this.selectedCity.set(first);
        this.publishSelectedCity.emit(first);
        this.fetchWeather(first);
      } else {
        this.weatherData.emit(null);
      }
    });
  }

  private fetchWeather(city: CityCoords): void {
    this.weatherService
      .getWeatherByCoords(city.latitude, city.longitude)
      .subscribe(res => {
        this.weatherData.emit(res);
      });
  }

  public onSelectionChange(city: AutoCompleteSelectEvent): void {
    console.log('Selected city:', city);
    this.publishSelectedCity.emit(city.value);
    this.selectedCity.set(city.value);

    // this.weatherService
    //   .getWeatherByCoords(city.value.latitude, city.value.longitude)
    //   .subscribe(res => {
    //     this.weatherData.emit(res);
    //   });
  }

  public clearSearchData(): void {
    this.cities.set([]);
    this.publishSelectedCity.emit(null);
    this.weatherData.emit(null);
    this.selectedCity.set(null);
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
