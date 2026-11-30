import { Component } from '@angular/core';
import { clientesDemo } from '../../models/clientes-demo';
import { FormCliente } from '../form-cliente/form-cliente';
import { Cliente } from '../../models/cliente';

@Component({
  imports: [FormCliente],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.scss',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
 public clientes = clientesDemo;
eliminar(id: number) {
  this.clientes = this.clientes.filter(c => c.id !== id);
}
addCliente(cliente: Cliente){
   this.clientes = [...this.clientes, cliente];
}
}
