import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, NewDepartment } from '../models/department';

@Injectable({ providedIn: 'root' })
export class DepartmentService {

  private api = 'http://localhost:8081/api/departments';

  constructor(private http: HttpClient) {}

  // Get all departments
  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(this.api);
  }

  getDepartments(): Observable<Department[]> {
    return this.getAll();
  }

  // Create new department (with depcode)
  create(dept: Partial<Department> | NewDepartment): Observable<Department> {
    return this.http.post<Department>(this.api, dept);
  }

  // Update department
  update(id: number, dept: Partial<Department> | NewDepartment): Observable<Department> {
    return this.http.put<Department>(`${this.api}/${id}`, dept);
  }

  // Delete department
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
  // DOWNLOAD
download(): Observable<Blob> {
  return this.http.get(`${this.api}/export`, {
    responseType: 'blob'
  });
}

// UPLOAD
upload(file: File): Observable<any> {
  const formData = new FormData();
  formData.append('file', file);

  return this.http.post(`${this.api}/import`, formData);
}
}
