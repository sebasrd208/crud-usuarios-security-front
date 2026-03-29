import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioRequest } from '../../../Entidades/usuarios-request';
import { Router } from '@angular/router';
import { Service } from '../../../Servidor/service';
import { AuthService } from '../../../Servidor/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-usuarios',
  imports: [FormsModule],
  templateUrl: './guardar-usuarios.html',
  styleUrl: './guardar-usuarios.css',
})
export class GuardarUsuarios {

  usuario: UsuarioRequest = {
    username: '',
    password: '',
    rol: 'USER'
  }

  showPassword: boolean = false;
  confirmPassword: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
  ) { }

  registrar() {
    if (!this.usuario.username || !this.usuario.password || !this.usuario.rol) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }

    if (this.usuario.password !== this.confirmPassword) {
      Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
      return;
    }
    console.log(this.usuario);

    this.authService.registrar(this.usuario).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Usuario registrado correctamente', 'success');
        this.router.navigate(['login']);
      },
      error: () => {
        Swal.fire('Error', 'No se pudo registrar', 'error');
      }
    });
  }

  login() {
    this.router.navigate(['login']);
  }
}
