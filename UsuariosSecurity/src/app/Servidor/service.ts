import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TelefonoResponse } from '../Entidades/telefono-response';
import { TelefonoRequest } from '../Entidades/telefono-request';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Service {

  constructor(private http: HttpClient) { }

  url = 'http://localhost:8050/telefono';

  listarTelefonos() {
    return this.http.get<TelefonoResponse[]>(this.url);
  }

  guardarTelefono(producto: TelefonoRequest): Observable<TelefonoResponse> {
    return this.http.post<TelefonoResponse>(this.url, producto);
  }

  editarTelefono(id: number, dto: TelefonoRequest): Observable<TelefonoResponse> {
    return this.http.put<TelefonoResponse>(this.url + "/" + id, dto);
  }

  buscarTelefono(id: number) {
    return this.http.get<TelefonoResponse>(this.url + '/buscar?id=' + id);
  }

  buscarMarcaTelefono(marca: string) {
    return this.http.get<TelefonoResponse>(this.url + '/' + marca);
  }

  buscarCategoriaTelefono(categoria: string) {
    return this.http.get<TelefonoResponse>(this.url + '/' + categoria);
  }

  eliminarTelefono(id: number) {
    return this.http.delete(this.url + '/' + id);
  }

  buscarPorMarca(marca: string) {
    return this.http.get<TelefonoResponse>(this.url + '/' + marca);
  }

  buscarPorCategoria(categoria: string) {
    return this.http.get<TelefonoResponse[]>(this.url + '/categoria?categoria=' + categoria);
  }
}
