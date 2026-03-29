import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioRequest } from '../../../Entidades/usuarios-request';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { AuthService } from '../../../Servidor/auth.service';

@Component({
  selector: 'app-editar-usuarios',
  imports: [FormsModule],
  templateUrl: './editar-usuarios.html',
  styleUrl: './editar-usuarios.css',
})
export class EditarUsuarios implements OnInit {

  rutaAnterior: string = '';

  ngOnInit(): void {
    const usuarioGuardado = localStorage.getItem('usuarios_key');
    const state = history.state;
    if (state && state.rutaAnterior) {
      this.rutaAnterior = state.rutaAnterior;
    }

    if (usuarioGuardado) {
      const data = JSON.parse(usuarioGuardado);
      this.usuario = data;
      this.idUsuario = data.id;      
    }
    console.log("Mensaje: "+usuarioGuardado);
  }

  constructor(
    private router: Router,
    private service: AuthService
  ) { }

  usuario: UsuarioRequest = {
    username: '',
    password: '',
    rol: 'USER'
  };

  idUsuario: number = 0;
  passwordActual: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;


  isAdmin() {
    return this.service.isAdmin();
  }

  editar() {
    if (!this.usuario.username || !this.passwordActual) {
      Swal.fire('Error', 'Completa los campos obligatorios', 'error');
      return;
    }

    if (this.usuario.password || this.confirmPassword) {

      if (!this.usuario.password || !this.confirmPassword) {
        Swal.fire('Error', 'Completa ambos campos de nueva contraseña', 'error');
        return;
      }

      if (this.usuario.password !== this.confirmPassword) {
        Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
        return;
      }
    }

    this.service.editar(this.idUsuario, this.usuario, this.passwordActual).subscribe({
      next: () => {
        Swal.fire({
          title: 'Editado!',
          text: 'El usuario se editó con éxito!',
          icon: 'success',
          timer: 3000,
          showConfirmButton: false
        }).then(() => {
          Swal.fire({
            title: 'Sesión finalizada',
            text: 'Por motivos de seguridad, debes iniciar sesión nuevamente después de actualizar tus datos.',
            icon: 'info',
            confirmButtonText: 'Entendido',
            allowOutsideClick: false,
            allowEscapeKey: false
          }).then(() => {
            Swal.fire({
              title: 'SESION FINALIZADA',
              text: 'Vuelve a iniciar sesión!',
              icon: 'success',
              timer: 3000,
              showConfirmButton: false
            });
            localStorage.removeItem('username');
            localStorage.removeItem('password');

            this.router.navigate(['login']);
          });
        });
      },
      error: (err) => {
        if (err.status === 409) {
          Swal.fire('Error', 'Contraseña actual incorrecta', 'error');
        } else if (err.status === 403) {
          Swal.fire('Sin permiso', 'No tienes permisos', 'error');
        } else {
          Swal.fire('Error', 'Error al editar usuario', 'error');
        }
      }
    });
  }  

  cancelar() {
    Swal.fire({
      title: 'Cancelado!',
      text: 'Se canceló la modificación',
      icon: 'warning',
    }).then(() => {
      if (this.isAdmin()) {
        if (this.rutaAnterior) {
          this.router.navigateByUrl(this.rutaAnterior);
        } else {
          this.router.navigate(['listar']);
        }
      } else {
        this.router.navigate(['listar-telefonos']);
      }
    });
  }
}
