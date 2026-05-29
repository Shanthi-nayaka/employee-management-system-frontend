import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';

import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-download-dialog',
  standalone: true,
  templateUrl: './download-dialog.component.html',
  styleUrls: ['./download-dialog.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    MatRadioModule
  ]
})
export class DownloadDialogComponent {

  // 🔹 Export type
  exportType: 'all' |'today' | 'week' | 'month' | 'custom' = 'today';

  // 🔹 Employee filter
  employeeFilter: 'all' | 'active' | 'inactive' = 'all';

  // 🔹 Dates (IMPORTANT: separate objects)
  fromDate: Date | null = null;
  toDate: Date | null = null;

  constructor(
    public dialogRef: MatDialogRef<DownloadDialogComponent>,
    private employeeService: EmployeeService
  ) {}

  // 🔹 Quick buttons
  setQuickFilter(type: 'all'|'today' | 'week' | 'month') {
    this.exportType = type;
  }

  // 🔹 Format date WITHOUT timezone issue
  formatDate(date: Date): string {
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split('T')[0];
  }

  // 🔹 Download logic
  download() {

    let from = '';
    let to = '';

    // ✅ Custom validation
    if (this.exportType === 'custom') {

      if (!this.fromDate || !this.toDate) {
        alert('Please select both From and To dates');
        return;
      }

      if (this.toDate < this.fromDate) {
        alert('To Date cannot be earlier than From Date');
        return;
      }

      from = this.formatDate(this.fromDate);
      to = this.formatDate(this.toDate);
    }

    console.log('FROM:', from);
    console.log('TO:', to);
    console.log('STATUS:', this.employeeFilter);

    this.employeeService
      .downloadFile(this.exportType, from, to, this.employeeFilter)
      .subscribe(blob => {

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'employees.xlsx';
        a.click();

        this.dialogRef.close(true);
      });
  }

  close() {
    this.dialogRef.close();
  }
  onFromDateChange() {
  if (this.toDate && this.fromDate && this.toDate < this.fromDate) {
    this.toDate = null; // reset invalid date
  }
}
}