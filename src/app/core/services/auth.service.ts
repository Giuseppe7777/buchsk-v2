import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private base = '/auth';
  private storageKey = 'jwt';

  constructor(private api: ApiService) {}

  // Register
  register(user: { phone: string; password: string; firstName: string; lastName: string; ico: string; }): Observable<any> {
    return this.api.post(`${this.base}/register`, user);
  }

  // Send OTP
  sendOtp(phone: string): Observable<any> {
    return this.api.post(`${this.base}/send-otp`, { phone });
  }

  // Verify OTP
  verifyOtp(phone: string, code: string, ico: string): Observable<any> {
    return this.api.post(`${this.base}/verify-otp`, { phone, code, ico });
  }

  // Login
  login(data: { phone: string; password: string }): Observable<{ token: string }> {
    return this.api.post<{ token: string }>(`${this.base}/login`, data).pipe(
      tap(res => {
        if (res?.token) {
          localStorage.setItem(this.storageKey, res.token);
          console.log('JWT token:', res.token);
        }
      })
    );
  }

  forgotPassword(phone: string) {
    return this.api.post(`${this.base}/forgot-password`, { phone });
  }

  resetPassword(data: { phone: string; otp: string; newPassword: string }): Observable<any> {
    return this.api.post(`${this.base}/reset-password`, data);
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRoles(): string[] {
    const token = this.getToken();
    if (!token) return [];
    try {
      const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
      return Array.isArray(payload?.roles) ? payload.roles : [];
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }
}
