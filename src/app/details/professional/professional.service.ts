import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Professional } from './professional.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfessionalService {

  private baseUrl = 'http://localhost:8081/api/professional';

  constructor(private http: HttpClient) {}

  // GET BY EMAIL
  getProfessionalByEmail(email: string): Observable<Professional> {
    return this.http.get<Professional>(`${this.baseUrl}/email/${email}`);
  }

  // CREATE
  createProfessional(data: Professional): Observable<Professional> {
    return this.http.post<Professional>(this.baseUrl, data);
  }

  // UPDATE BY EMAIL
  updateProfessionalByEmail(email: string, data: Professional): Observable<Professional> {
    return this.http.put<Professional>(`${this.baseUrl}/email/${email}`, data);
  }

  // DELETE BY EMAIL
  deleteProfessionalByEmail(email: string) {
    return this.http.delete(`${this.baseUrl}/email/${email}`);
  }
}