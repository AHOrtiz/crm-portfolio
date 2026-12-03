import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BACKEND_URL } from '../config/config';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';

@Service()
export class ClientesService {
  private http = inject(HttpClient);
  private apiUrl: string = `${BACKEND_URL}/clientes`;

  obtenerTodos():Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  eliminar(id:number):Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  crear(cliente: Omit<Cliente, 'id'>):Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }
}
