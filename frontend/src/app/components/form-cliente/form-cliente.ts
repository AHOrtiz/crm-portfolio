import { Component, inject,output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cliente } from '../../models/cliente';

@Component({
  imports: [ReactiveFormsModule],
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
      id: Date.now(),
      ...this.form.getRawValue(),
      etapa: 'nuevo',
    };
    this.clienteNuevo.emit(cliente);
    this.form.reset();
  }
}
