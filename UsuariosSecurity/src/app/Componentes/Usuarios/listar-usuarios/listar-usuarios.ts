import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuariosResponse } from '../../../Entidades/usuarios-response';
import { AuthService } from '../../../Servidor/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-usuarios',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-usuarios.html',
  styleUrl: './listar-usuarios.css',
})
export class ListarUsuarios implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(private router: Router, private service: AuthService) { }

  usuarios: UsuariosResponse[] = [];
  sortColumn: keyof UsuariosResponse = 'id';
  sortDirection: 'asc' | 'desc' = 'asc';

  listar() {
    this.service.listarUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los productos', 'error');
      },
    });
  }

  editar(usuarios_x: UsuariosResponse) {
    Swal.fire({
      title: 'Datos cargados!',
      text: 'Los datos del usuario se cargaron con éxito.',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000,
    }).then(() => {
      localStorage.setItem('usuarios_key', JSON.stringify(usuarios_x));
      this.router.navigate(['editar-usuarios']);
    })
  }

  ordenarUsuarios(columna: keyof UsuariosResponse) {
    if (this.sortColumn === columna) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columna;
      this.sortDirection = 'asc';
    }

    this.usuarios.sort((a, b) => {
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
  
  guardar() {
    this.router.navigate(['registro']);
  }

  regresar() {
    this.router.navigate(['listar-telefonos']);
  }
}
