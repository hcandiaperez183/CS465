import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  constructor(private authentication: Authentication) {}

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  onLogout(): void {
    this.authentication.logout();
  }
}