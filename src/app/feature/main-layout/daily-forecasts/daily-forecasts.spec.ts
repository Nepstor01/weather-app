import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyForecasts } from './daily-forecasts';

describe('DailyForecasts', () => {
  let component: DailyForecasts;
  let fixture: ComponentFixture<DailyForecasts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyForecasts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyForecasts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
