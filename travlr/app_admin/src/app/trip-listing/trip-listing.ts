import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, TripCard],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
})
export class TripListing implements OnInit {
  trips = signal<Trip[]>([]);
  message = signal('');

  constructor(
    private tripData: TripData,
    private router: Router,
    private authentication: Authentication
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  // called when a card reports that its trip was deleted
  onTripDeleted(): void {
    this.getTrips();
  }

  private getTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips.set(value);
        this.message.set(value.length > 0
          ? 'There are ' + value.length + ' trips available.'
          : 'There were no trips retrieved from the database');
      },
      error: (error: any) => {
        console.log('Error: ' + error.message);
        this.message.set('Could not load trips. Is the Express server running?');
      }
    });
  }
}