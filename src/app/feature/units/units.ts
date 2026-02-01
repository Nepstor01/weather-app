import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';
type UnitsPreset = 'metric' | 'imperial';

@Component({
  selector: 'app-units',
  imports: [
    CommonModule,
    MultiSelectModule,
    FormsModule,
    RadioButtonModule,
    SelectModule,
  ],
  templateUrl: './units.html',
  styleUrl: './units.scss',
})
export class Units {
  unitOptions = signal<any[]>([]);

  readonly system = signal<UnitsPreset>('metric');
  selected: Record<string, string | null> = {
    temperature: 'celsius',
    wind: 'kmh',
    precipitation: 'mm',
  };
  readonly viewOptions = computed(() => {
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
  activePreset: UnitsPreset | null = 'metric';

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

  togglePreset(): void {
    console.log('Check system');

    this.system.set(this.system() === 'metric' ? 'imperial' : 'metric');

    console.log(this.viewOptions());

    this.activePreset = this.system();
  }
}
