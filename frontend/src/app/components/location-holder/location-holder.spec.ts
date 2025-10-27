import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationHolder } from './location-holder';

describe('LocationHolder', () => {
  let component: LocationHolder;
  let fixture: ComponentFixture<LocationHolder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationHolder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationHolder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
