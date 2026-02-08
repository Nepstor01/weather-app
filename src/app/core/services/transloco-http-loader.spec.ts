import { TestBed } from '@angular/core/testing';
import { TranslocoLoader } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './transloco-http-loader';

describe('TranslocoLoader', () => {
  let service: TranslocoLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TranslocoHttpLoader);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
