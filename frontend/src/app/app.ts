import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaClientes } from './components/lista-clientes/lista-clientes';

@Component({
  imports: [RouterOutlet,ListaClientes],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('crm-frontend');
}
