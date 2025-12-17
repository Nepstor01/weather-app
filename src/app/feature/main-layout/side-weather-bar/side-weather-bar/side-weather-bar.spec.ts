import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideWeatherBar } from './side-weather-bar';

describe('SideWeatherBar', () => {
  let component: SideWeatherBar;
  let fixture: ComponentFixture<SideWeatherBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideWeatherBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideWeatherBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
