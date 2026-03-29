import { Component, OnInit } from '@angular/core';
import { TelefonoResponse } from '../../../Entidades/telefono-response';
import Swal from 'sweetalert2';
import { Service } from '../../../Servidor/service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listar-telefonos',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-telefonos.html',
  styleUrl: './listar-telefonos.css',
})
export class ListarTelefonos implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(private router: Router, private service: Service) { }

  telefonos: TelefonoResponse[] = [];
  telefonosFiltrados: TelefonoResponse[] = [];
  idBusqueda: number = 0;
  filtro = { marca: '', categoria: '' };
  sortColumn: keyof TelefonoResponse = 'id';
  sortDirection: 'asc' | 'desc' = 'asc';

  listar() {
    this.service.listarTelefonos().subscribe({
      next: (data) => {
        this.telefonos = data;
        this.telefonosFiltrados = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los productos', 'error');
      },
    });
  }

  filtrarTelefonos() {
    const marca = this.filtro.marca?.toLowerCase().trim() || '';
    const categoria = this.filtro.categoria?.toLowerCase().trim() || '';

    if (marca === '' && categoria === '') {
      this.telefonos = [...this.telefonosFiltrados]; // 🔥 clave
      return;
    }

    this.telefonos = this.telefonosFiltrados.filter(t => {
      const coincideMarca = t.marca.toLowerCase().startsWith(marca);
      const coincideCategoria = t.categoria.toLowerCase().startsWith(categoria);

      return coincideMarca && coincideCategoria;
    });
  }


  buscar() {
    if (!this.idBusqueda) {
      this.listar();
      return;
    }

    if (this.idBusqueda <= 0) {
      Swal.fire('Error', 'Ingresa un ID válido', 'error');
      return;
    }

    this.service.buscarTelefono(this.idBusqueda).subscribe({
      next: (telefono) => {
        this.telefonos = [telefono];
      },
      error: (err) => {
        if (err.status === 404) {
          Swal.fire('No encontrado', 'El teléfono con ese ID no existe', 'info');
        } else if (err.status === 401) {
          Swal.fire('No autenticado', 'Debes iniciar sesión', 'warning');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes acceso a esta operacion', 'error');
        } else {
          Swal.fire('Error', 'Error generico de busqueda', 'error');
        }
      },
    });
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar teléfono?',
      text: 'Esta accion no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarTelefono(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'Telefono eliminado correctamente', 'success');
            this.listar();
          },
          error: (error) => {
            if (error.status === 403) {
              Swal.fire('Error', 'Necesitas permisos para eliminar este teléfono', 'error');
              return;
            }
            Swal.fire('Error', 'No se pudo eliminar', 'error');
          },
        });
      }
    })
  }

  guardar() {
    this.router.navigate(['guardar-telefonos']);
  }

  editar(telefono_x: TelefonoResponse) {
    Swal.fire({
      title: 'Datos cargados!',
      text: 'Los datos del mueble se cargaron con éxito.',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000,
    }).then(() => {
      localStorage.setItem('telefono_key', JSON.stringify(telefono_x));
      this.router.navigate(['editar-telefonos']);
    })
  }

  ordenarTelefonos(columna: keyof TelefonoResponse) {    
    if (this.sortColumn === columna) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columna;
      this.sortDirection = 'asc';
    }

    this.telefonos.sort((a, b) => {
      const valA = a[columna];
      const valB = b[columna];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return this.sortDirection === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        return this.sortDirection === 'asc'
          ? (valA as number) - (valB as number)
          : (valB as number) - (valA as number);
      }
    });
  }
}
