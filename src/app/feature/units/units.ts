import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { EventsBusService } from '../../core/services/events-bus.service';
import { CityCoords } from '../../shared/interfaces/city-coords.interfaces';
type UnitsPreset = 'metric' | 'imperial';

@Component({
  selector: 'app-units',
  imports: [CommonModule, TranslocoDirective],
  templateUrl: './units.html',
  styleUrl: './units.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Units {
  public selectedCity = input<CityCoords>();

  // DI
  private readonly eventsBusService = inject(EventsBusService);
  private readonly translocoService = inject(TranslocoService);

  public isOpen = signal(false);
  public isLangOpen = signal(false);
  public currentLang = signal('en');
  public availableLangs = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  ];

  public currentLangFlag = computed(() => {
    const lang = this.availableLangs.find(l => l.code === this.currentLang());
    return lang?.flag ?? '🇬🇧';
  });

  private unitOptions = signal<any[]>([]);

  public unitsSettings = output<string>();

  public readonly system = signal<string>('metric');
  public readonly viewOptions = computed(() => {
    console.log('viewOptions recompute', this.system());
    const activeSystem = this.system();

    return this.unitOptions().map(group => ({
      ...group,
      items: group.items.map((item: any) => ({
        ...item,
        checked: item.system === activeSystem,
      })),
    }));
  });

  public activePreset: string | null = 'metric';

  @HostListener('document:keydown.escape')
  onEscapePress(): void {
    this.closeDropdown();
  }

  constructor() {
    this.unitOptions.set([
      {
        label: 'Temperature',
        items: [
          {
            label: 'Celsius (°C)',
            value: 'metric',
            group: 'temperature',
            system: 'metric',
            disabled: true,
          },
          {
            label: 'Fahrenheit (°F)',
            value: 'imperial',
            group: 'temperature',
            system: 'imperial',
            disabled: true,
          },
        ],
      },
      {
        label: 'Wind Speed',
        items: [
          {
            label: 'km/h',
            value: 'metric',
            group: 'wind',
            system: 'metric',
            disabled: true,
          },
          {
            label: 'm/s',
            value: 'imperial',
            group: 'wind',
            system: 'imperial',
            disabled: true,
          },
        ],
      },
      {
        label: 'Precipitation',
        items: [
          {
            label: 'Millimeters (mm)',
            value: 'metric',
            group: 'precipitation',
            system: 'metric',
            disabled: true,
          },
          {
            label: 'Inches (in)',
            value: 'imperial',
            group: 'precipitation',
            system: 'imperial',
            disabled: true,
          },
        ],
      },
    ]);
  }

  public toggleDropdown(): void {
    this.isOpen.set(!this.isOpen());
  }

  public closeDropdown(): void {
    this.isOpen.set(false);
  }

  public toggleLangDropdown(): void {
    this.isLangOpen.set(!this.isLangOpen());
  }

  public closeLangDropdown(): void {
    this.isLangOpen.set(false);
  }

  public changeLang(langCode: string): void {
    this.translocoService.setActiveLang(langCode);
    this.currentLang.set(langCode);
    this.closeLangDropdown();
  }

  public togglePreset(): void {
    if (!this.selectedCity()) {
      alert('Please select a city first to change units');
      return;
    }

    this.system.set(this.system() === 'metric' ? 'imperial' : 'metric');
    this.activePreset = this.system();

    console.log(this.viewOptions());

    if (this.system() === 'imperial') {
      this.eventsBusService.publishUnitsSettingChange({
        latitude: this.selectedCity()?.latitude ?? null,
        longitude: this.selectedCity()?.longitude ?? null,
        temperature_unit: 'fahrenheit',
        precipitation_unit: 'inch',
        wind_speed_unit: 'ms',
      });
    } else {
      this.eventsBusService.publishUnitsSettingChange({
        latitude: this.selectedCity()?.latitude ?? null,
        longitude: this.selectedCity()?.longitude ?? null,
        temperature_unit: null,
        precipitation_unit: null,
        wind_speed_unit: null,
      });
      console.log('metric selected');
    }
  }
}
