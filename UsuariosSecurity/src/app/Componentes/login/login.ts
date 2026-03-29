import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Service } from '../../Servidor/service';
import { AuthService } from '../../Servidor/auth.service';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username: string = '';
  password: string = '';
  showPassword: boolean = false;

  constructor(
    private router: Router,
    private service: Service,
    private authService: AuthService,
  ) { }

  login() {
    if (!this.username || !this.password) {
      Swal.fire('Error', 'Completa todos los campos', 'error');
      return;
    }
    
    this.authService.listarUsuarios().subscribe(usuarios => {

      const user = usuarios.find(
        u => u.username === this.username
      );

      if (!user) {
        Swal.fire('Error', 'Usuario no encontrado', 'error');
        return;
      }
      
      this.authService.login(this.username, this.password);
      
      localStorage.setItem('rol', user.rol);
      
      this.service.listarTelefonos().subscribe({
        next: () => {
          Swal.fire('Bienvenido', 'Inicio de sesión exitosa, bienvenido(a) ' + this.username, 'success');
          this.router.navigate(['listar-telefonos']);
        },
        error: () => {
          Swal.fire('Error', 'Datos de acceso incorrectos', 'error');
          this.authService.logout();
        }
      });

    });
  }
  
  registro() {
    this.router.navigate(['registro']);
  }
}