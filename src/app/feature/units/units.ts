import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
  selector: 'app-units',
  imports: [CommonModule, MultiSelectModule],
  templateUrl: './units.html',
  styleUrl: './units.scss',
})
export class Units {
  unitOptions!: any[];

  constructor() {
    this.unitOptions = [
      {
        label: 'Temperature',
        items: [
          { label: 'Celsius (°C)', value: 'celsius' },
          { label: 'Fahrenheit (°F)', value: 'fahrenheit' },
        ],
      },
      {
        label: 'Wind Speed',
        items: [
          { label: 'km/h', value: 'kmph' },
          { label: 'mph', value: 'mph' },
        ],
      },
      {
        label: 'Precipitation',
        items: [
          { label: 'Millimeters (mm)', value: 'mm' },
          { label: 'Inches (in)', value: 'in' },
        ],
      },
    ];
  }

  public selectSettings(event: any): void {
    console.log(event);
  }
}
