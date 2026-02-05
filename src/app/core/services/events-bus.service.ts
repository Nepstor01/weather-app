import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventsBusService {
  private unitsSettings: Subject<{
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit?: string;
    temperature_unit?: string;
    precipitation_unit?: string;
  }> = new BehaviorSubject<{
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit?: string;
    temperature_unit?: string;
    precipitation_unit?: string;
  }>({
    latitude: null,
    longitude: null,
    wind_speed_unit: undefined,
    temperature_unit: undefined,
    precipitation_unit: undefined,
  });
  public unitsSettings$ = this.unitsSettings.asObservable();

  public publishUnitsSettingChange(unit: {
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit?: string;
    temperature_unit?: string;
    precipitation_unit?: string;
  }): void {
    console.log('EventsBus: Units setting changed to', unit);

    this.unitsSettings.next(unit);
  }
}
