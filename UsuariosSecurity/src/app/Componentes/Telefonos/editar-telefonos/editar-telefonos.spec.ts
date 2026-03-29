import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarTelefonos } from './editar-telefonos';

describe('EditarTelefonos', () => {
  let component: EditarTelefonos;
  let fixture: ComponentFixture<EditarTelefonos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarTelefonos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarTelefonos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
