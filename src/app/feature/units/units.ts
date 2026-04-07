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
import { toSignal } from '@angular/core/rxjs-interop';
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
  public currentLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });
  public availableLangs = [
    { code: 'en', label: 'English', flag: '/assets/flags/usa.png' },
    { code: 'ru', label: 'Русский', flag: '/assets/flags/ru.png' },
    { code: 'ro', label: 'Română', flag: '/assets/flags/md.png' },
  ];

  public currentLangFlag = computed(() => {
    const lang = this.availableLangs.find(l => l.code === this.currentLang());
    return lang?.flag ?? '🇬🇧';
  });

  private unitOptions = signal<any[]>([
    {
      labelKey: 'units_selector.temperature',
      items: [
        {
          labelKey: 'units_selector.celsius',
          value: 'metric',
          group: 'temperature',
          system: 'metric',
          disabled: true,
        },
        {
          labelKey: 'units_selector.fahrenheit',
          value: 'imperial',
          group: 'temperature',
          system: 'imperial',
          disabled: true,
        },
      ],
    },
    {
      labelKey: 'units_selector.windSpeed',
      items: [
        {
          labelKey: 'units_selector.kmh',
          value: 'metric',
          group: 'wind',
          system: 'metric',
          disabled: true,
        },
        {
          labelKey: 'units_selector.ms',
          value: 'imperial',
          group: 'wind',
          system: 'imperial',
          disabled: true,
        },
      ],
    },
    {
      labelKey: 'units_selector.precipitation',
      items: [
        {
          labelKey: 'units_selector.millimeters',
          value: 'metric',
          group: 'precipitation',
          system: 'metric',
          disabled: true,
        },
        {
          labelKey: 'units_selector.inches',
          value: 'imperial',
          group: 'precipitation',
          system: 'imperial',
          disabled: true,
        },
      ],
    },
  ]);

  public unitsSettings = output<string>();

  public readonly system = signal<string>('metric');
  public readonly viewOptions = computed(() => {
    console.log('viewOptions recompute', this.system());
    const activeSystem = this.system();
    const lang = this.currentLang(); // Track language changes

    return this.unitOptions().map(group => ({
      ...group,
      label: this.translocoService.translate(group.labelKey),
      items: group.items.map((item: any) => ({
        ...item,
        label: this.translocoService.translate(item.labelKey),
        checked: item.system === activeSystem,
      })),
    }));
  });

  public activePreset: string | null = 'metric';

  @HostListener('document:keydown.escape')
  onEscapePress(): void {
    this.closeDropdown();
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
    console.log(langCode);

    this.translocoService.setActiveLang(langCode);
    this.closeLangDropdown();
  }

  public togglePreset(): void {
    if (!this.selectedCity()) {
      alert(this.translocoService.translate('units_selector.selectCityFirst'));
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
