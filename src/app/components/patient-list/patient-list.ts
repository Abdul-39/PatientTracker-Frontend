import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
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
    private cd: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {

    this.patientSubscription = this.patientService.getPatients()
      .subscribe({

        next: (data) => {

          this.patients = data ?? [];

          this.cd.detectChanges();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  editPatient(id: number): void {

    this.router.navigate(['/manage', id]);

  }

  deletePatient(id: number): void {

    const confirmDelete = confirm('Are you sure you want to delete this patient?');

    if (!confirmDelete) {
      return;
    }

    this.patientService.deletePatient(id)
      .subscribe({

        next: () => {

          alert('Patient deleted successfully.');

          // Refresh patient list
          this.loadPatients();

        },

        error: (err) => {

          console.error(err);

          alert('Failed to delete patient.');

        }

      });

  }

  ngOnDestroy(): void {

    this.patientSubscription?.unsubscribe();

  }

}