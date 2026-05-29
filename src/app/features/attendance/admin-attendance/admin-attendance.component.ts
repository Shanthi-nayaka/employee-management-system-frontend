import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewEncapsulation } from '@angular/core';

import { AdminAttendanceService }
from './admin-attendance.service';

@Component({
  selector: 'app-admin-attendance',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-attendance.component.html',
  styleUrls: ['./admin-attendance.component.css']
})
export class AdminAttendanceComponent
implements OnInit {

  dashboard: any = {};

  attendanceList: any[] = [];

  selectedStatus = '';

  fromDate = '';
  toDate = '';

  searchText = '';

  showEditModal = false;

  // ================= PAGINATION =================

  currentPage = 1;

  itemsPerPage = 5;

  // ================= EDIT =================

  selectedAttendance: any = {
    id: null,
    checkInTime: '',
    checkOutTime: '',
    workingHours: 0,
    status: ''
  };

  constructor(
    private attendanceService:
    AdminAttendanceService
  ) {}

  // ================= INIT =================

  ngOnInit(): void {

    const today =
      new Date().toISOString().split('T')[0];

    this.fromDate = today;

    this.toDate = today;

    this.loadDashboard();

    this.loadAttendance();
  }

  // ================= DASHBOARD =================

  loadDashboard() {

    this.attendanceService
      .getDashboardSummary()
      .subscribe({

        next: (res) => {

          this.dashboard = res;
        },

        error: (err) => {

          console.log(err);
        }
      });
  }

  // ================= LOAD ATTENDANCE =================

  loadAttendance() {

    this.attendanceService
      .getTodayAttendance()
      .subscribe({

        next: (res: any) => {

          this.attendanceList = res;

          this.currentPage = 1;
        },

        error: (err) => {

          console.log(err);
        }
      });
  }

  // ================= FILTER =================

  applyFilters() {

    this.attendanceService
      .filterAttendance(
        this.fromDate,
        this.toDate,
        this.selectedStatus,
        this.searchText
      )
      .subscribe({

        next: (res) => {

          this.attendanceList = res;

          this.currentPage = 1;
        },

        error: (err) => {

          console.log(err);
        }
      });
  }

  // ================= PAGINATION =================

  get paginatedAttendance() {

    const start =
      (this.currentPage - 1)
      * this.itemsPerPage;

    return this.attendanceList.slice(
      start,
      start + this.itemsPerPage
    );
  }

  get totalPages() {

    return Math.ceil(
      this.attendanceList.length /
      this.itemsPerPage
    );
  }

  changePage(page: number) {

    if (
      page < 1 ||
      page > this.totalPages
    ) {
      return;
    }

    this.currentPage = page;
  }

  // ================= EDIT MODAL =================

  openEditModal(item: any) {

  this.selectedAttendance = {

    id: item.id,

    checkInTime:
      item.checkInTime
      ?.substring(0, 16) || '',

    checkOutTime:
      item.checkOutTime
      ?.substring(0, 16) || '',

    workingHours:
      item.workingHours || 0,

    status:
      item.status || 'ABSENT'
  };

  this.calculateAttendance();

  this.showEditModal = true;
}
  closeModal() {

    this.showEditModal = false;
  }

  // ================= SAVE =================

  saveAttendance() {

    this.attendanceService
      .updateAttendance(
        this.selectedAttendance.id,
        this.selectedAttendance
      )
      .subscribe({

        next: () => {

          this.showEditModal = false;

          this.applyFilters();
        },

        error: (err) => {

          console.log(err);
        }
      });
  }
  calculateAttendance() {

  const checkIn =
    this.selectedAttendance.checkInTime;

  const checkOut =
    this.selectedAttendance.checkOutTime;

  // RESET

  this.selectedAttendance.workingHours = 0;

  this.selectedAttendance.status =
    'ABSENT';

  // NO CHECK IN

  if (!checkIn) {

    return;
  }

  // CHECK IN ONLY

  if (checkIn && !checkOut) {

    this.selectedAttendance.status =
      'IN_PROGRESS';

    return;
  }

  // CALCULATE HOURS

  const inTime =
    new Date(checkIn).getTime();

  const outTime =
    new Date(checkOut).getTime();

  // INVALID

  if (outTime < inTime) {

    alert(
      'Check Out cannot be before Check In'
    );

    return;
  }

  const diff =
    outTime - inTime;

  const hours =
    Math.floor(
      diff / (1000 * 60 * 60)
    );

  this.selectedAttendance.workingHours =
    hours;

  // STATUS

  if (hours >= 9) {

    this.selectedAttendance.status =
      'PRESENT';
  }

  else if (hours >= 6) {

    this.selectedAttendance.status =
      'HALF_DAY';
  }

  else {

    this.selectedAttendance.status =
      'ABSENT';
  }
}

  // ================= EXPORT =================

  downloadExcel() {

    this.attendanceService
      .downloadAttendanceExcel()
      .subscribe({

        next: (response: Blob) => {

          const blob =
            new Blob(
              [response],
              {
                type:
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
              }
            );

          const url =
            window.URL.createObjectURL(blob);

          const a =
            document.createElement('a');

          a.href = url;

          a.download =
            'attendance.xlsx';

          a.click();

          window.URL
            .revokeObjectURL(url);
        },

        error: (err) => {

          console.log(err);
        }
      });
  }

  // ================= DONUT CHART =================

  get donutStyle(): string {

    const total =
      this.dashboard.totalEmployees || 1;

    const present =
      ((this.dashboard.presentEmployees || 0)
      / total) * 100;

    const absent =
      ((this.dashboard.absentEmployees || 0)
      / total) * 100;

    const halfday =
      ((this.dashboard.halfDayEmployees || 0)
      / total) * 100;

    const leave =
      ((this.dashboard.leaveEmployees || 0)
      / total) * 100;

    return `
      conic-gradient(
        #16a34a 0% ${present}%,
        #ef4444 ${present}% ${present + absent}%,
        #f59e0b ${present + absent}% ${present + absent + halfday}%,
        #8b5cf6 ${present + absent + halfday}% 100%
      )
    `;
  }
}
