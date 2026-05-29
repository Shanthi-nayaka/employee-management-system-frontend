import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SnapshotService {

  private baseUrl = 'http://localhost:8081/api/snapshot';

  constructor(private http: HttpClient) {}

  // GET snapshot by email
  getSnapshotByEmail(email: string) {
    return this.http.get(`${this.baseUrl}/email/${email}`);
  }

  // UPDATE snapshot by email
  updateSnapshotByEmail(email: string, snapshot: any) {
    return this.http.put(`${this.baseUrl}/email/${email}`, snapshot);
  }

  // CREATE snapshot
  createSnapshot(snapshot: any) {
    return this.http.post(this.baseUrl, snapshot);
  }

  // DELETE snapshot by email
  deleteSnapshotByEmail(email: string) {
    return this.http.delete(`${this.baseUrl}/email/${email}`);
  }

}