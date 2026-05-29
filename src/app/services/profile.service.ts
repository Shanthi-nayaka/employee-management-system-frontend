import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProfileService {

  private api = 'http://localhost:8081/api/profile';

  constructor(private http: HttpClient) {}
private profileSubject = new BehaviorSubject<any>(null);
profile$ = this.profileSubject.asObservable();

// ✅ store profile globally
setProfile(profile: any) {
  this.profileSubject.next(profile);
}
  // own profile
  getMyProfile(): Observable<any> {
    return this.http.get(`${this.api}/me`);
  }

  updateMyProfile(data: any): Observable<any> {
    return this.http.put(`${this.api}/me`, data);
  }

  uploadMyPhoto(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.put(`${this.api}/me/photo`, formData);
  }

  // admin view employee profile
  getProfile(email: string): Observable<any> {
    return this.http.get(`${this.api}/${email}`);
  }

  updateProfile(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/${email}`, data);
  }

  uploadPhoto(email: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.put(`${this.api}/${email}/photo`, formData);
  }

  deletePhoto(email: string) {
    return this.http.delete(`${this.api}/${email}/photo`);
  }
  deleteMyPhoto() {
  return this.http.delete(`${this.api}/me/photo`);
}
}