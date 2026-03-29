import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TelefonoResponse } from '../../../Entidades/telefono-response';
import { Router } from '@angular/router';
import { Service } from '../../../Servidor/service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-telefonos',
  imports: [FormsModule],
  templateUrl: './editar-telefonos.html',
  styleUrl: './editar-telefonos.css',
})
export class EditarTelefonos implements OnInit {

  ngOnInit(): void {
    const telefonoModificado = localStorage.getItem('telefono_key');
    if (telefonoModificado) {
      this.telefono = JSON.parse(telefonoModificado);
    }
  }

  constructor(private router: Router, private service: Service) { }

  telefono: TelefonoResponse = {
    id: 0,
    marca: '',
    categoria: '',
    precio: 0
  };

  editar() {
    this.service.editarTelefono(this.telefono.id, this.telefono).subscribe({
      next: (response) => {
        Swal.fire({
          title: 'Editado!',
          text: 'El teléfono se editó con éxito!',
          icon: 'success',
          showConfirmButton: false,
          timer: 3000
        });
        this.router.navigate(['listar-telefonos']);
      },
      error: (err) => {
        if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permiso de ADMINISTRADOR', 'error');
        } else if (err.status === 401) {
          Swal.fire('Error', 'No estas autenticado', 'error');
        } else {
          Swal.fire('Error', 'Error al editar el producto', 'error');
        }
      }
    });
  }

  cancelar() {
    this.router.navigate(['listar-telefonos']);
  }
}
