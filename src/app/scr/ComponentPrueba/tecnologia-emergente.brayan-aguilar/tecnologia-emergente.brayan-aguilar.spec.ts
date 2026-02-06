import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteBrayanAguilar } from './tecnologia-emergente.brayan-aguilar';

describe('TecnologiaEmergenteBrayanAguilar', () => {
  let component: TecnologiaEmergenteBrayanAguilar;
  let fixture: ComponentFixture<TecnologiaEmergenteBrayanAguilar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteBrayanAguilar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecnologiaEmergenteBrayanAguilar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
