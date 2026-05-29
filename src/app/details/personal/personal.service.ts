import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Personal } from './personal.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonalService {

  private baseUrl = 'http://localhost:8081/api/personal';

  constructor(private http: HttpClient) {}

  // GET BY EMAIL
  getPersonalByEmail(email: string): Observable<Personal> {
    return this.http.get<Personal>(`${this.baseUrl}/email/${email}`);
  }

  // CREATE
  createPersonal(data: Personal): Observable<Personal> {
    return this.http.post<Personal>(this.baseUrl, data);
  }

  // UPDATE BY EMAIL
  updatePersonalByEmail(email: string, data: Personal): Observable<Personal> {
    return this.http.put<Personal>(`${this.baseUrl}/email/${email}`, data);
  }

  // DELETE BY EMAIL
  deletePersonalByEmail(email: string) {
    return this.http.delete(`${this.baseUrl}/email/${email}`);
  }

}