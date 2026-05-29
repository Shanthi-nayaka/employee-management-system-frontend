import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AttendanceService } from './attendance.service';

import { Attendance } from '../models/attendance';
import { AttendanceSummary } from '../models/attendance-summary';

import { AuthService } from '../../auth/auth.service';

import {
  MatSnackBar,
  MatSnackBarModule
} from '@angular/material/snack-bar';

import { AttendanceCalendarComponent }
from './calendar/attendance-calendar.component';

@Component({
  selector: 'app-attendance',
  standalone: true,
  encapsulation: ViewEncapsulation.None,

  imports: [
    CommonModule,
    FormsModule,
    MatSnackBarModule,
    AttendanceCalendarComponent
  ],

  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css']
})
export class AttendanceComponent implements OnInit {

  attendanceList: Attendance[] = [];

  summary!: AttendanceSummary;

  leaveBalance: any;
  today = new Date();
  todayAttendance: any;
  showLeaveDetails = false;

  selectedLeave: any = null;
 

  leaveHistory: any[] = [];

  loading = false;

  email = '';

  todayStatus = 'Not Checked In';

  showLeaveModal = false;
  

  leaveData = {

  leaveType: 'CASUAL_LEAVE',
  fromDate: '',

  toDate: '',

  reason: ''
};

  constructor(

    private attendanceService: AttendanceService,

    private authService: AuthService,

    private snackBar: MatSnackBar,

    private http: HttpClient

  ) {}

  // ================= INIT =================
ngOnInit(): void {

  this.email =
    this.authService.getEmail() || '';

  this.loadAttendance();

  this.loadSummary();

  this.loadLeaveBalance();
  this.loadLeaveHistory();

  // NOTIFICATION

  const leaveMessage =
    localStorage.getItem('leaveNotification');

  if (leaveMessage) {

    this.snackBar.open(

      leaveMessage,

      'Close',

      {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      }
    );

    localStorage.removeItem(
      'leaveNotification'
    );
  }
}

  // ================= LOAD ATTENDANCE =================

  loadAttendance() {

  this.loading = true;

  this.attendanceService
    .getMyAttendance(this.email)
    .subscribe({

      next: (res) => {

        this.attendanceList = res;

        const today =
          new Date()
          .toISOString()
          .split('T')[0];

       this.todayAttendance =
  res.find(
    a => a.attendanceDate === today
  );

        if (this.todayAttendance) {

          if (
            this.todayAttendance.checkOutTime
          ) {

            this.todayStatus =
              'Checked Out';
          }

          else if (
            this.todayAttendance.checkInTime
          ) {

            this.todayStatus =
              'Checked In';
          }

          else {

            this.todayStatus =
              this.todayAttendance.status;
          }

        } else {

          this.todayStatus =
            'Not Checked In';
        }

        this.loading = false;
      },

      error: () => {

        this.loading = false;
      }
    });
}
loadLeaveHistory() {

  this.http.get<any[]>(

    `http://localhost:8081/api/leaves/my?email=${this.email}`

  ).subscribe({

    next: (res) => {

      this.leaveHistory = res;
    },

    error: (err) => {

      console.log(err);
    }
  });
}
  // ================= SUMMARY =================

  

  // ================= LOAD SUMMARY =================

  loadSummary() {

    this.attendanceService
      .getSummary(this.email)
      .subscribe({

        next: (res) => {
          this.summary = res;
        }
      });
  }
  loadLeaveBalance() {

  this.attendanceService
    .getLeaveBalance(this.email)
    .subscribe({

      next: (res) => {

        this.leaveBalance = res;
      },

      error: (err) => {

        console.error(err);
      }
    });
}
  // ================= CHECK IN =================

checkIn() {

  this.attendanceService
    .checkIn(this.email)
    .subscribe({

      next: () => {

        this.snackBar.open(
          'Checked In Successfully',
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          }
        );

        this.loadAttendance();

        this.loadSummary();
      },

      error: (err) => {

        const message =
          typeof err.error === 'string'
            ? err.error
            : err.error.message || 'Already checked in today';

        this.snackBar.open(
          message,
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          }
        );
      }
    });
}

  // ================= CHECK OUT =================

 checkOut() {

  this.attendanceService
    .checkOut(this.email)
    .subscribe({

      next: () => {

        this.snackBar.open(
          'Checked Out Successfully',
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          }
        );

        this.loadAttendance();

        this.loadSummary();
      },

      error: (err) => {

        const message =
          typeof err.error === 'string'
            ? err.error
            : err.error.message || 'Check Out Failed';

        this.snackBar.open(
          message,
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          }
        );
      }
    });
}
openLeaveModal() {

  this.showLeaveModal = true;
}

closeLeaveModal() {

  this.showLeaveModal = false;
}

applyLeave() {

  // START + END DATE VALIDATION

  const start =
    new Date(this.leaveData.fromDate);

  const end =
    new Date(this.leaveData.toDate);

  // EMPTY CHECK

  if (
    !this.leaveData.fromDate ||
    !this.leaveData.toDate
  ) {

    this.snackBar.open(

      'Please select dates',

      'Close',

      {
        duration: 3000
      }
    );

    return;
  }

  // END DATE SMALLER THAN START DATE

  if (end < start) {

    this.snackBar.open(

      'End Date cannot be before Start Date',

      'Close',

      {
        duration: 3000,
        panelClass: ['error-snackbar']
      }
    );

    return;
  }

  // REASON VALIDATION

  if (!this.leaveData.reason.trim()) {

    this.snackBar.open(

      'Please enter reason',

      'Close',

      {
        duration: 3000
      }
    );

    return;
  }

  // API CALL

  this.http.post(

    `http://localhost:8081/api/leaves/apply?email=${this.email}`,

    this.leaveData

  ).subscribe({

    next: () => {

      this.snackBar.open(

        'Leave Applied Successfully',

        'Close',

        {
          duration: 3000
        }
      );

      // CLOSE MODAL

      this.showLeaveModal = false;

      // RESET FORM

      this.leaveData = {

  leaveType: 'CASUAL_LEAVE',

  fromDate: '',

  toDate: '',

  reason: ''
};

      // RELOAD

      this.loadLeaveBalance();

      this.loadAttendance();
    },

    error: () => {

      this.snackBar.open(

        'Failed To Apply Leave',

        'Close',

        {
          duration: 3000
        }
      );
    }
  });
}
viewLeave(leave: any) {

  this.selectedLeave = leave;

  this.showLeaveDetails = true;
}

closeLeaveDetails() {

  this.showLeaveDetails = false;
}

}