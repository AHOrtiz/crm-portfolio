import { Component, inject, signal } from '@angular/core';
import { clientesDemo } from '../../models/clientes-demo';
import { FormCliente } from '../form-cliente/form-cliente';
import { Cliente } from '../../models/cliente';
import { ClientesService } from '../../services/clientes.service';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [FormCliente],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.scss',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
  private authService = inject(AuthService);
  public clientesService = inject(ClientesService);
  clientes = signal<Cliente[]>([]);

  obtenerClientes() {
    this.clientesService.obtenerTodos().subscribe((data: Cliente[]) => {
      this.clientes.set(data);
    });
  }

  ngOnInit() {
    this.obtenerClientes();
  }
  eliminar(id: number) {
    this.clientesService.eliminar(id).subscribe(() => {
      this.clientes.update((lista) => lista.filter((c) => c.id !== id));
    });
  }
  addCliente(datos: Omit<Cliente, 'id'>) {
    this.clientesService.crear(datos).subscribe((nuevo) => {
      this.clientes.update((lista) => [...lista, nuevo]);
    });
  }
  cerrarSesion() {
    this.authService.logout();
  }
}
