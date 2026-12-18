import { Inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';

@Injectable({ providedIn: 'root' })
export class Authentication {
  private tokenKey = 'travlr-token';

  // A signal, so every component that shows login state updates when it changes
  private token = signal('');

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripData: TripData
  ) {
    this.token.set(this.storage.getItem(this.tokenKey) ?? '');
  }

  getToken(): string {
    return this.token();
  }

  saveToken(token: string): void {
    this.storage.setItem(this.tokenKey, token);
    this.token.set(token);
  }

  logout(): void {
    this.storage.removeItem(this.tokenKey);
    this.token.set('');
  }

  // Logged in = we have a token and it hasn't expired yet
  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  getCurrentUser(): User | null {
    if (!this.isLoggedIn()) return null;
    const { email, name } = JSON.parse(atob(this.getToken().split('.')[1]));
    return { email, name } as User;
  }

  login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripData.login(user, passwd).pipe(
      tap((res: AuthResponse) => this.saveToken(res.token))
    );
  }

  register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripData.register(user, passwd).pipe(
      tap((res: AuthResponse) => this.saveToken(res.token))
    );
  }
}