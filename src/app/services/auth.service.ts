import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly authenticated = signal(false);
  private readonly usernameSignal = signal('');

  readonly authState = this.authenticated.asReadonly();
  readonly usernameState = this.usernameSignal.asReadonly();

  login(username: string, password: string): boolean {
    const success = username.trim().length > 0 && password.trim().length > 0;
    this.authenticated.set(success);
    this.usernameSignal.set(success ? username : '');
    return success;
  }

  logout(): void {
    this.authenticated.set(false);
    this.usernameSignal.set('');
  }

  get isAuthenticated(): boolean {
    return this.authenticated();
  }

  get username(): string {
    return this.usernameSignal();
  }
}
