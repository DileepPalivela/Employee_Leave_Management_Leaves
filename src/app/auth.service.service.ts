import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthServiceService {
  private baseUrl = 'http://localhost:8081/lms/users';
  private TOKEN_KEY = 'auth_token';

  constructor(private http: HttpClient) {}

  // ===== Auth =====
  login(email: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, { email, password }).pipe(
      tap(res => {
        if (res?.token) {
          localStorage.setItem(this.TOKEN_KEY, res.token);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // ===== JWT helpers =====
  private decodeJwtPayload<T = any>(token: string | null): T | null {
    try {
      if (!token) return null;
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = JSON.parse(atob(parts[1]));
      return payload as T;
    } catch {
      return null;
    }
  }

  getEmailFromToken(): string | null {
    const payload = this.decodeJwtPayload<{ sub?: string }>(this.getToken());
    return payload?.sub ?? null;
  }


  // ===== Password change =====
  updatePassword(newPassword: string) {
    const token = this.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`
    });
    return this.http.put(`${this.baseUrl}/update-password`, { newPassword }, { headers, responseType: 'text' });
  }

  // ===== Register user =====
  register(userData: { name: string; email: string; password: string; role?: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, userData);
  }
}
