import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BACKEND_URL } from '../config/config';
import { tap } from 'rxjs';
import { Router } from '@angular/router';

@Service()
export class AuthService {
  private http = inject(HttpClient);
   private router = inject(Router);
  private apiUrl: string = `${BACKEND_URL}/auth`;

  login(email:string,password:string){
    return this.http
    .post<{access_token:string}>(`${this.apiUrl}/login`,{email,password})
    .pipe(tap((res)=>localStorage.setItem('token', res.access_token)))
  }
    logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
