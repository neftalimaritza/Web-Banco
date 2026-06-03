import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AltaTarjetas } from './alta-tarjetas';

describe('AltaTarjetas', () => {
  let component: AltaTarjetas;
  let fixture: ComponentFixture<AltaTarjetas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AltaTarjetas],
    }).compileComponents();

    fixture = TestBed.createComponent(AltaTarjetas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
