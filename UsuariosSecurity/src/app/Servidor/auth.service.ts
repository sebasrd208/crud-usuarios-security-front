import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsuarioRequest } from '../Entidades/usuarios-request';
import { map, Observable } from 'rxjs';
import { UsuariosResponse } from '../Entidades/usuarios-response';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http: HttpClient) { }

  private url = 'http://localhost:8050/usuarios';

  login(username: string, password: string) {
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
  }

  registrar(usuario: UsuarioRequest): Observable<any> {
    return this.http.post(this.url + '/registrar', usuario);
  }

  editar(id:number, usuario: UsuarioRequest, passwordActual: string): Observable<any> {
    return this.http.put(this.url + '/modificacion?id='+id+"&passwordActual="+passwordActual, usuario);
  }

  listarUsuarios() {
    return this.http.get<UsuariosResponse[]>(this.url);
  }

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('password');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('username');
  }  

  isAdmin(): boolean {
    return localStorage.getItem('rol') === 'ADMIN';
  }

  isUser(): boolean {
    return localStorage.getItem('rol') === 'USER';
  }
}
