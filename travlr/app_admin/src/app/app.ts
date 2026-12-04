import { Component } from '@angular/core';
import { TripListing } from './trip-listing/trip-listing';

@Component({
  imports: [TripListing],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}