import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Servidor/auth.service';
import Swal from 'sweetalert2';
import { UsuariosResponse } from '../../Entidades/usuarios-response';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})

export class Navbar implements OnInit {

  ngOnInit(): void {
    this.listar();
  }

  constructor(
    private router: Router,
    public authService: AuthService,
  ) { }

  get usuario(): string | null {
    return localStorage.getItem('username');
  }

  usuarios: UsuariosResponse[] = [];

  isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  isAdmin() {
    return this.authService.isAdmin();
  }

  logout() {
    Swal.fire({
      title: 'CERRAR SESIÓN',
      text: '¿Estas seguro de cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Cerrar sesión',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire('HECHO', 'Cerraste sesión exitosamente', 'success');
        this.authService.logout();
        localStorage.removeItem('username');
        localStorage.removeItem('password');
        this.router.navigate(['login']);
      }
    });
  }

  login() {
    this.router.navigate(['login']);
  }

  registro() {
    this.router.navigate(['registro']);
  }

  guardar() {
    this.router.navigate(['guardar-telefonos']);
  }

  listar() {
    this.authService.listarUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar usuarios', 'error');
      },
    });
  }


  editar() {
    const username = localStorage.getItem('username');

    if (!username) {
      Swal.fire('Error', 'No hay usuario en sesión', 'error');
      return;
    }

    const usuarioEncontrado = this.usuarios.find(
      u => u.username === username
    );

    if (!usuarioEncontrado) {
      Swal.fire('Error', 'No se encontró el usuario', 'error');
      return;
    }

    Swal.fire({
      title: 'Datos cargados!',
      text: 'Se cargaron tus datos correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 1500,
    }).then(() => {
      localStorage.setItem('usuarios_key', JSON.stringify(usuarioEncontrado));
      this.router.navigate(['editar-usuarios'], {
        state: { rutaAnterior: this.router.url }
      });
    });
  }
  

  mostrar() {
    this.router.navigate(['listar']);
  }
}
