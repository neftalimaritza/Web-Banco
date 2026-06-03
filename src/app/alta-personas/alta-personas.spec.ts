import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AltaPersonas } from './alta-personas';

describe('AltaPersonas', () => {
  let component: AltaPersonas;
  let fixture: ComponentFixture<AltaPersonas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AltaPersonas],
    }).compileComponents();

    fixture = TestBed.createComponent(AltaPersonas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
