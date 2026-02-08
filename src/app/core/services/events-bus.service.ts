import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventsBusService {
  private unitsSettings: Subject<{
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit: string | null;
    temperature_unit: string | null;
    precipitation_unit: string | null;
  }> = new BehaviorSubject<{
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit: string | null;
    temperature_unit: string | null;
    precipitation_unit: string | null;
  }>({
    latitude: null,
    longitude: null,
    wind_speed_unit: null,
    temperature_unit: null,
    precipitation_unit: null,
  });
  public unitsSettings$ = this.unitsSettings.asObservable();

  public publishUnitsSettingChange(unit: {
    latitude: number | null;
    longitude: number | null;
    wind_speed_unit: string | null;
    temperature_unit: string | null;
    precipitation_unit: string | null;
  }): void {
    this.unitsSettings.next(unit);
  }
}
