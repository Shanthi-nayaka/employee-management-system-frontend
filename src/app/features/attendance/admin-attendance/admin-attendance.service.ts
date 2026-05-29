import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AdminAttendanceService {

  private api =
    'http://localhost:8081/api/admin/attendance';

  constructor(private http: HttpClient) {}

  getDashboardSummary() {
    return this.http.get(
      `${this.api}/dashboard`
    );
  }

  getTodayAttendance() {
    return this.http.get<any[]>(
      `${this.api}/today`
    );
  }

  // ✅ FILTER
  filterAttendance(
  fromDate: string,
  toDate: string,
  status?: string,
  search?: string
) {

  let url =
  `${this.api}/filter?fromDate=${fromDate}&toDate=${toDate}`;

  if (status) {
    url += `&status=${status}`;
  }

  if (search) {
    url += `&search=${search}`;
  }

  return this.http.get<any[]>(url);
}
  updateAttendance(
  id: number,
  data: any
) {

  return this.http.put(
    `${this.api}/update/${id}`,
    data
  );
}
downloadAttendanceExcel() {

  return this.http.get(

    `${this.api}/export`,

    {
      responseType: 'blob'
    }
  );
}
}