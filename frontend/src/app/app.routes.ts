import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { ListaClientes } from './components/lista-clientes/lista-clientes';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {path:'login',component:Login},
  {path:'clientes',component:ListaClientes,canActivate:[authGuard]},
  {path:'',redirectTo:'clientes',pathMatch:'full'},
  {path:'**',redirectTo:'clientes'}
];
