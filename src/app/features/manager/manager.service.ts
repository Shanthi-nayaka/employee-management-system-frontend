import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  private api =
    'http://localhost:8081/api/leaves';

  constructor(
    private http: HttpClient
  ) {}

  // ================= GET LEAVES =================

  getManagerLeaves(
    managerEmpId: string
  ): Observable<any[]> {

    return this.http.get<any[]>(

      `${this.api}/manager/${managerEmpId}`

    );
  }

  // ================= TEAM MEMBERS =================

  getManagerEmployees(
    managerEmpId: string
  ): Observable<any[]> {

    return this.http.get<any[]>(

      `http://localhost:8081/api/employees/manager/${managerEmpId}`

    );
  }

  // ================= APPROVE =================

  approveLeave(
    id: number,
    managerEmpId: string
  ): Observable<any> {

    return this.http.put(

      `${this.api}/approve/${id}?managerEmpId=${managerEmpId}`,

      {}

    );
  }

  // ================= REJECT =================

  // ================= REJECT =================

rejectLeave(
  id: number,
  managerEmpId: string,
  rejectRemark: string
): Observable<any> {

  return this.http.put(

    `${this.api}/reject/${id}?managerEmpId=${managerEmpId}&rejectRemark=${encodeURIComponent(rejectRemark)}`,

    {}

  );
}
  // ================= EMPLOYEE SIDE VIEW =================

getEmployeeSideView(empId: string): Observable<any> {
  return this.http.get<any>(
    `http://localhost:8081/api/manager/employee/${empId}`
  );
}
}