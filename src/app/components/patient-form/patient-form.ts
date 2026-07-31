import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PatientService, Patient } from '../../services/patient';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './patient-form.html',
  styleUrls: ['./patient-form.css']
})
export class PatientForm implements OnInit {

  patientForm!: FormGroup;

  patientId: number = 0;
  isEditMode: boolean = false;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.patientForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      age: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      gender: [
        '',
        Validators.required
      ],

      contact: [
        '',
        [
          Validators.required,
          Validators.minLength(11),
          Validators.maxLength(11)
        ]
      ],

      doctorId: [
        null,
        Validators.required
      ]

    });

    // Check if editing an existing patient
    const id = this.route.snapshot.paramMap.get('id');
   
    if (id) {

      this.patientId = Number(id);
      this.isEditMode = true;

      this.loadPatient(this.patientId);

    }

  }

  loadPatient(id: number): void {

    this.patientService.getPatientById(id)
      .subscribe({

       next: (patient) => {

  console.log(patient);

  this.patientForm.patchValue({
    name: patient.name,
    age: patient.age,
    gender: patient.gender,
    contact: patient.contact,
    doctorId: patient.doctorId
  });


        },

        error: (error) => {

          console.error('Error loading patient:', error);

        }

      });

  }

 savePatient(): void {

  if (this.patientForm.invalid) {
    this.patientForm.markAllAsTouched();
    return;
  }

  if (this.isEditMode) {

    const updatedPatient = {
  id: this.patientId,
  name: this.patientForm.value.name,
  age: this.patientForm.value.age,
  gender: this.patientForm.value.gender,
  contact: this.patientForm.value.contact,
  doctorId: this.patientForm.value.doctorId
};

    this.patientService.updatePatient(
    this.patientId,
    updatedPatient as any
).subscribe({
    next: res => {
        alert("Patient updated successfully");
    },
    error: err => {
        console.log(err);
    }
});

  } else {

    this.patientService.addPatient(this.patientForm.value as Patient)
      .subscribe({

        next: (response) => {

          console.log(response);
          alert('Patient added successfully');

          this.patientForm.reset();

        },

        error: (error) => {

          console.error(error);

        }

      });

  }

 }}