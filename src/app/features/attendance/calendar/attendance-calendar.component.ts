import {
  Component,
  Input,
  OnChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import { MatFormFieldModule } from '@angular/material/form-field';

import { MatInputModule } from '@angular/material/input';

import { MatSelectModule } from '@angular/material/select';

import {
  ViewEncapsulation
} from '@angular/core';

@Component({
  selector: 'app-attendance-calendar',

  standalone: true,

  encapsulation: ViewEncapsulation.None,

  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],

  templateUrl:
    './attendance-calendar.component.html',

  styleUrls: [
    './attendance-calendar.component.css'
  ]
})
export class AttendanceCalendarComponent
implements OnChanges {

  @Input()
  attendanceList: any[] = [];

  currentDate = new Date();

  monthYear = '';

  calendarDays: any[] = [];

  weekDays = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
  ];

  selectedAttendance: any = null;

  // ================= INIT =================

  ngOnChanges(): void {

    this.generateCalendar();
  }

  // ================= CALENDAR =================

  generateCalendar() {

    this.calendarDays = [];

    const year =
      this.currentDate.getFullYear();

    const month =
      this.currentDate.getMonth();

    this.monthYear =
      this.currentDate.toLocaleString(
        'default',
        {
          month: 'long',
          year: 'numeric'
        }
      );

    const firstDay =
      new Date(year, month, 1).getDay();

    const totalDays =
      new Date(year, month + 1, 0).getDate();

    // EMPTY CELLS

    for (let i = 0; i < firstDay; i++) {

      this.calendarDays.push(null);
    }

    // ================= DAYS =================

    for (let day = 1; day <= totalDays; day++) {

      const dateObj =
        new Date(year, month, day);

      const formattedDate =
        dateObj.getFullYear()
        + '-'
        + String(month + 1).padStart(2, '0')
        + '-'
        + String(day).padStart(2, '0');

      const attendance =
        this.attendanceList.find(
          a => a.attendanceDate === formattedDate
        );

      const dayOfWeek =
        dateObj.getDay();

      const isWeekend =
        dayOfWeek === 0 ||
        dayOfWeek === 6;

      // ================= FINAL STATUS =================

      let finalStatus = '';

      if (attendance?.status) {

        finalStatus = attendance.status;

      } else if (isWeekend) {

        finalStatus = 'WEEK_OFF';
      }

      // ================= PUSH =================

      this.calendarDays.push({

        day,

        fullDate: formattedDate,

        status: finalStatus,

        holidayName:
          attendance?.holidayName || '',

        checkInTime:
          attendance?.checkInTime || null,

        checkOutTime:
          attendance?.checkOutTime || null,

        today:
          this.isToday(dateObj)
      });
    }
  }

  // ================= TODAY =================

  isToday(date: Date): boolean {

    const today = new Date();

    return (

      date.getDate()
      === today.getDate()

      &&

      date.getMonth()
      === today.getMonth()

      &&

      date.getFullYear()
      === today.getFullYear()
    );
  }

  // ================= PREVIOUS =================

  previousMonth() {

    this.currentDate =
      new Date(

        this.currentDate.getFullYear(),

        this.currentDate.getMonth() - 1,

        1
      );

    this.generateCalendar();
  }

  // ================= NEXT =================

  nextMonth() {

    this.currentDate =
      new Date(

        this.currentDate.getFullYear(),

        this.currentDate.getMonth() + 1,

        1
      );

    this.generateCalendar();
  }

  // ================= DETAILS =================

  openDetails(day: any) {

    this.selectedAttendance = day;
  }

  closeEdit() {

    this.selectedAttendance = null;
  }
}