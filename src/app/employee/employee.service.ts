import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Department } from '../models/department';

export interface Employee {
  id?: number;
  empid: string;
  name: string;
  email: string;
  status?: string;

  // ✅ DOJ
  doj?: string; 
  dol?: string;// yyyy-MM-dd

  departmentId?: number;
  roleId?: number;
  managerEmpId?: string;

  department?: {
    id: number;
    name: string;
  };

  role?: {
    id: number;
    role: string;
  };
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {

  private api = 'http://localhost:8081/api/employees';
  private deptApi = 'http://localhost:8081/api/departments';

  constructor(private http: HttpClient) {}

  // ================= GET =================
  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.api);
  }

  // ================= CREATE =================
  add(employee: Employee): Observable<Employee> {
    const payload = this.buildPayload(employee);
    return this.http.post<Employee>(this.api, payload);
  }

  // ================= UPDATE =================
  update(id: number, employee: Employee): Observable<Employee> {
    const payload = this.buildPayload(employee);
    return this.http.put<Employee>(`${this.api}/${id}`, payload);
  }

  // ================= DELETE =================
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  // ================= DEPARTMENTS =================
  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.deptApi);
  }

  // ================= DOWNLOAD (ADVANCED) =================
downloadFile(
  type: 'all' | 'today' | 'week' | 'month' | 'custom',
  from?: string,
  to?: string,
  status?: string
) {
  let params = new HttpParams().set('type', type);

  if (type === 'custom') {
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
  }

  if (status && status !== 'all') {
    params = params.set('status', status);
  }

  return this.http.get(`${this.api}/export`, {
    params,
    responseType: 'blob'
  });
}

  // ================= UPLOAD =================
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.api}/import`, formData);
  }

  // ================= COMMON PAYLOAD BUILDER =================
private buildPayload(employee: Employee) {

  return {

    empid: employee.empid,

    name: employee.name,

    email: employee.email,

    departmentId: employee.departmentId,

    roleId: employee.roleId,

    managerEmpId: employee.managerEmpId || null,

    status: employee.status || null,

    doj: employee.doj || null,

    dol: employee.dol || null // ✅ ADD
  };
}
  getEmployeesByManager(
  managerEmpId: string
) {

  return this.http.get<any[]>(

    `http://localhost:8081/api/employees/manager/${managerEmpId}`

  );
}
}

