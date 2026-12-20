import { Component, inject,output } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cliente } from '../../models/cliente';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [ReactiveFormsModule,FormsModule, MatFormFieldModule, MatInputModule,  MatButtonModule],
  selector: 'app-form-cliente',
  styleUrl: './form-cliente.scss',
  templateUrl: './form-cliente.html',
})
export class FormCliente {
  private fb = inject(FormBuilder);
  clienteNuevo = output<Cliente>();

  form = this.fb.nonNullable.group({
     nombre:['',Validators.required],
     email: ['', [Validators.required, Validators.email]],
     telefono:[''],
     empresa:['',Validators.required]

  });
  guardar() {
    if (this.form.invalid) return;

    const cliente: Cliente = {
      ...this.form.getRawValue(),
      etapa: 'nuevo',
      id: 0
    };
    this.clienteNuevo.emit(cliente);
    this.form.reset();
  }
}
