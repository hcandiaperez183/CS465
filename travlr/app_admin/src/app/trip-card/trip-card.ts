import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  imports: [CommonModule],
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  @Input('trip') trip: any;
  @Output() deleted = new EventEmitter<string>(); // tells the listing to refresh

  constructor(
    private router: Router,
    private tripData: TripData,
    private authentication: Authentication
  ) {}

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  editTrip(trip: any): void {
    // stash the code so the edit page knows which trip to load
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  deleteTrip(trip: any): void {
    if (!confirm('Delete ' + trip.name + '?')) return;
    this.tripData.deleteTrip(trip.code).subscribe({
      next: () => this.deleted.emit(trip.code),
      error: (error: any) => console.log('Error: ' + error.message)
    });
  }
}