import { Routes } from '@angular/router';
import { PatientList } from './components/patient-list/patient-list';
import { PatientForm } from './components/patient-form/patient-form';

export const routes: Routes = [

  // Patient List
  {
    path: 'patients',
    component: PatientList
  },

  // Add Patient
  {
    path: 'manage',
    component: PatientForm
  },

  // Edit Patient
  {
    path: 'manage/:id',
    component: PatientForm
  },

  // Default Route
  {
    path: '',
    redirectTo: 'patients',
    pathMatch: 'full'
  },

  // Invalid Route
  {
    path: '**',
    redirectTo: 'patients'
  }

];