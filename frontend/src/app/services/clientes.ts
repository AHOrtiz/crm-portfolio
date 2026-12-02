import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BACKEND_URL } from '../config/config';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';

@Service()
export class Clientes {
  private http = inject(HttpClient);
  private apiUrl: string = `${BACKEND_URL}/clientes`;

  obtenerTodos():Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }
}
