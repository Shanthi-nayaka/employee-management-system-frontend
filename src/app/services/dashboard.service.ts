import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  // 🔹 keep dashboard APIs under one base path
  private readonly baseUrl = 'http://localhost:8081/api/dashboard';

  constructor(private http: HttpClient) {}

  /** Total employees count */
  getTotalEmployees(): Observable<number> {
    return this.http.get<number>(
      `${this.baseUrl}/summary`
    );
  }

  /** Total departments count */
  getTotalDepartments(): Observable<number> {
    return this.http.get<number>(
      `${this.baseUrl}/summary`
    );
  }

  /** Employees count grouped by department */
  getEmployeesByDepartment(): Observable<Record<string, number>> {
    return this.http.get<Record<string, number>>(
      `${this.baseUrl}/employees-by-department`
    );
  }
  getEmployeeStatus() {
  return this.http.get<any>('http://localhost:8081/api/dashboard/employee-status');
}
}

