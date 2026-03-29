import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Service } from '../../../Servidor/service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-telefonos',
  imports: [FormsModule],
  templateUrl: './guardar-telefonos.html',
  styleUrl: './guardar-telefonos.css',
})
export class GuardarTelefonos {

  constructor(private router: Router, private service: Service) {}

  telefono = {
    marca: '',
    categoria: '',
    precio: 0
  }

  guardar() {
    if (!this.telefono.marca || !this.telefono.categoria || this.telefono.precio <= 0) {
      Swal.fire('Error', 'Datos invalidos', 'error');
      return;
    }

    this.service.guardarTelefono(this.telefono).subscribe({
      next: () => {
        Swal.fire('Exito', 'Telefono guardado correctamente.', 'success');
        this.router.navigate(['listar-telefonos']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'error');
        } else if (err.status === 401) {
          Swal.fire('Error', 'No estas autenticado', 'error');
        } else {
          Swal.fire('Error', 'Error al guardar el producto', 'error');          
        }
      },
    });
  }

  cancelar() {
    this.router.navigate(['listar-telefonos']);
  }
}
