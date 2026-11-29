import { Component } from '@angular/core';
import { clientesDemo } from '../../models/clientes-demo';

@Component({
  imports: [],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.scss',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
 public clientes = clientesDemo;

}
