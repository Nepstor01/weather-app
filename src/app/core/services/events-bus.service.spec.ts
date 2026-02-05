import { TestBed } from '@angular/core/testing';

import { EventsBusService } from './events-bus.service';

describe('EventsBus', () => {
  let service: EventsBusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventsBusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
