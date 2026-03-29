import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarTelefonos } from './guardar-telefonos';

describe('GuardarTelefonos', () => {
  let component: GuardarTelefonos;
  let fixture: ComponentFixture<GuardarTelefonos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarTelefonos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuardarTelefonos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
