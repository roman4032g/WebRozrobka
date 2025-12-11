import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }) {
    return this.http.post<{ token: string }>('/auth/login', data).pipe(
      tap(res => localStorage.setItem('token', res.token))
    );
  }

  register(data: { email: string; password: string }) {
    return this.http.post('/auth/register', data);
  }

  logout() {
    localStorage.removeItem('token');
  }

  isAuth(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
