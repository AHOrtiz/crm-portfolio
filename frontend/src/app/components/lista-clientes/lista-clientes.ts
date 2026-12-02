import { Component, inject, signal } from '@angular/core';
import { clientesDemo } from '../../models/clientes-demo';
import { FormCliente } from '../form-cliente/form-cliente';
import { Cliente } from '../../models/cliente';
import { Clientes } from '../../services/clientes';

@Component({
  imports: [FormCliente],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.scss',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
 public clientesService = inject(Clientes);
clientes = signal<Cliente[]>([]);

 obtenerClientes() {
     this.clientesService.obtenerTodos().subscribe((data: Cliente[]) => {
       this.clientes.set(data);
     });
  }

  ngOnInit() {
    this.obtenerClientes();
  }
// eliminar(id: number) {
//   this.clientes = this.clientes.filter(c => c.id !== id);
// }
// addCliente(cliente: Cliente){
//    this.clientes = [...this.clientes, cliente];
// }
}
