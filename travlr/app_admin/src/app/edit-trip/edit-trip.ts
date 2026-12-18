import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-edit-trip',
  styleUrl: './edit-trip.css',
  templateUrl: './edit-trip.html',
})
export class EditTrip implements OnInit {
  editForm!: FormGroup;
  submitted = signal(false);
  message = signal('');

  constructor(
    private formBuilder: FormBuilder,
    public router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    // the trip card saved the code of the trip we clicked
    const tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      alert("Something's wrong, couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripData.getTrip(tripCode).subscribe({
      next: (value: Trip[]) => {
        // the API returns an array, so take the first trip
        const trip = value[0];
        this.editForm.patchValue({
          ...trip,
          // a date input needs YYYY-MM-DD, but the database sends a full timestamp
          start: new Date(trip.start).toISOString().substring(0, 10)
        });
        this.message.set('Trip: ' + tripCode + ' retrieved');
      },
      error: (error: any) => {
        console.log('Error: ' + error.message);
        this.message.set('Could not load trip ' + tripCode);
      }
    });
  }

  // shortcut so the template can check each field's errors
  get f() {
    return this.editForm.controls;
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.editForm.invalid) return;

    this.tripData.updateTrip(this.editForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['']),
      error: (error: any) => {
        console.log('Error: ' + error.message);
        this.message.set('Could not save: ' + (error.error?.message ?? error.message));
      }
    });
  }
}
