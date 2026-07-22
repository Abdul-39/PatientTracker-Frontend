import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Patient, PatientService } from '../../services/patient';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css'
})
export class PatientList implements OnInit, OnDestroy {

  patients: Patient[] = [];

  private patientSubscription?: Subscription;

  constructor(
    private patientService: PatientService,
    private cd: ChangeDetectorRef
  ) {
    console.log('Constructor called');
  }

  ngOnInit(): void {

    console.log('ngOnInit called');

    this.patientSubscription = this.patientService.getPatients()
      .subscribe({

        next: (data) => {

          console.log('API Response:', data);

          this.patients = data ?? [];

          console.log('Patients Length:', this.patients.length);

          // Force UI refresh
          this.cd.detectChanges();

        },

        error: (err) => {

          console.error('API Error:', err);

        }

      });

  }


  ngOnDestroy(): void {

    console.log('PatientList Destroyed');

    // unsubscribe when component destroyed
    this.patientSubscription?.unsubscribe();

  }

}