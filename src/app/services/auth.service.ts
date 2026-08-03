import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly authenticated = signal(false);
  readonly authState = this.authenticated.asReadonly();

  login(username: string, password: string): boolean {
    const success = username.trim().length > 0 && password.trim().length > 0;
    this.authenticated.set(success);
    return success;
  }

  logout(): void {
    this.authenticated.set(false);
  }

  get isAuthenticated(): boolean {
    return this.authenticated();
  }
}
