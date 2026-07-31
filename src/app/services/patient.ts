import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Patient {
  patientId?: number;
  name: string;
  age: number;
  gender: string;
  contact: string;
  doctorId: number;
  doctorName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private apiUrl = 'https://localhost:7144/api/patients';

  constructor(private http: HttpClient) { }

  // GET All Patients
  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.apiUrl);
  }

  // GET Patient By Id
  getPatientById(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.apiUrl}/${id}`);
  }

  // POST Add Patient
  addPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(this.apiUrl, patient);
  }

  // PUT Update Patient
  updatePatient(id: number, patient: Patient): Observable<Patient> {
    return this.http.put<Patient>(`${this.apiUrl}/${id}`, patient);
  }

  // DELETE Patient
deletePatient(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}