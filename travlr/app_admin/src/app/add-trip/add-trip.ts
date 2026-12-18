import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-add-trip',
  styleUrl: './add-trip.css',
  templateUrl: './add-trip.html',
})
export class AddTrip implements OnInit {
  addForm!: FormGroup;
  submitted = signal(false);
  errorMessage = signal('');

  constructor(
    private formBuilder: FormBuilder,
    public router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  // shortcut so the template can check each field's errors
  get f() {
    return this.addForm.controls;
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.addForm.invalid) return;

    const { _id, ...newTrip } = this.addForm.value; // let MongoDB create the _id
    this.tripData.addTrip(newTrip).subscribe({
      next: () => this.router.navigate(['']),
      error: (error: any) => {
        console.log('Error: ' + error.message);
        this.errorMessage.set('Could not add the trip: ' + (error.error?.message ?? error.message));
      }
    });
  }
}