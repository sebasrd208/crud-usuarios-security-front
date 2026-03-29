import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarTelefonos } from './listar-telefonos';

describe('ListarTelefonos', () => {
  let component: ListarTelefonos;
  let fixture: ComponentFixture<ListarTelefonos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarTelefonos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarTelefonos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
