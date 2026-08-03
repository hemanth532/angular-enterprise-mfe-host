import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  readonly loginForm: FormGroup;

  error = '';

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit(): void {
    this.error = '';

    if (this.loginForm.invalid) {
      this.error = 'Please enter both username and password.';
      return;
    }

    const { username, password } = this.loginForm.value as {
      username: string;
      password: string;
    };

    if (this.authService.login(username, password)) {
      this.router.navigate(['/catalog']);
      return;
    }

    this.error = 'Login failed. Please try again.';
  }
}
