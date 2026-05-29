import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Attendance } from '../models/attendance';
import { AttendanceSummary } from '../models/attendance-summary';
import { LeaveBalance }
from '../models/leave-balance';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private api = 'http://localhost:8081/api/attendance';

  constructor(private http: HttpClient) {}

  // ================= CHECK IN =================

  checkIn(email: string): Observable<Attendance> {

    return this.http.post<Attendance>(
      `${this.api}/check-in`,
      { email }
    );
  }

  // ================= CHECK OUT =================

  checkOut(email: string): Observable<Attendance> {

    return this.http.post<Attendance>(
      `${this.api}/check-out`,
      { email }
    );
  }
  
  

  // ================= MY ATTENDANCE =================

  getMyAttendance(email: string): Observable<Attendance[]> {

    return this.http.get<Attendance[]>(
      `${this.api}/my?email=${email}`
    );
  }

  // ================= SUMMARY =================

  getSummary(email: string): Observable<AttendanceSummary> {

    return this.http.get<AttendanceSummary>(
      `${this.api}/summary?email=${email}`
    );
  }
 getLeaveBalance(email: string): Observable<LeaveBalance> {

  return this.http.get<LeaveBalance>(

    `http://localhost:8081/api/leaves/balance?email=${email}`

  );
}
}