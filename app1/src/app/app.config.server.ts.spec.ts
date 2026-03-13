import { TestBed } from '@angular/core/testing';

import { AppConfigServerTs } from './app.config.server.ts';

describe('AppConfigServerTs', () => {
  let service: AppConfigServerTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppConfigServerTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
