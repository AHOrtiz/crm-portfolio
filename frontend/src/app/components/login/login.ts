import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  entrar() {
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    this.authService.login(email, password).subscribe({
      next: () => console.log('Sesión iniciada'),
      error: () => console.log('Credenciales inválidas'),
    });
  }
}
