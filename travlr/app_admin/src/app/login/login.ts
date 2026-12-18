import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  formError = signal('');
  credentials = { email: '', password: '' };

  constructor(
    private router: Router,
    private authentication: Authentication
  ) {}

  onLoginSubmit(): void {
    this.formError.set('');
    if (!this.credentials.email || !this.credentials.password) {
      this.formError.set('All fields are required, please try again');
      return;
    }
    const user: User = { email: this.credentials.email, name: '' };
    this.authentication.login(user, this.credentials.password).subscribe({
      next: () => this.router.navigate(['']),
      error: () => this.formError.set('Incorrect email or password')
    });
  }
}
