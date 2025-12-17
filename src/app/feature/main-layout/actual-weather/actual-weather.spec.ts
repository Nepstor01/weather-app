import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualWeather } from './actual-weather';

describe('ActualWeather', () => {
  let component: ActualWeather;
  let fixture: ComponentFixture<ActualWeather>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualWeather]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualWeather);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
