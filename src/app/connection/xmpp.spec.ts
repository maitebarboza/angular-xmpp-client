import { TestBed } from '@angular/core/testing';
import { Xmpp } from './xmpp';

describe('Xmpp', () => {
  let service: Xmpp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Xmpp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
