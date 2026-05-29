import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Family } from './family.model';

@Injectable({
  providedIn: 'root'
})
export class FamilyService {

  private baseUrl = 'http://localhost:8081/api/family';

  constructor(private http: HttpClient) {}

  // GET by email
  getFamilyByEmail(email: string): Observable<Family> {
    return this.http.get<Family>(`${this.baseUrl}/email/${email}`);
  }

  // CREATE
  createFamily(data: Family): Observable<Family> {
    return this.http.post<Family>(this.baseUrl, data);
  }

  // UPDATE by email
  updateFamilyByEmail(email: string, data: Family): Observable<Family> {
    return this.http.put<Family>(`${this.baseUrl}/email/${email}`, data);
  }

  // DELETE by email
  deleteFamilyByEmail(email: string) {
    return this.http.delete(`${this.baseUrl}/email/${email}`);
  }
}