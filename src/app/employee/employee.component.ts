import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ViewEncapsulation } from '@angular/core';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';

import { EmployeeService, Employee } from './employee.service';
import { EmployeeDialogComponent } from './employee-dialog.component';
import { UploadDialogComponent } from './upload-dialog.component';
import { DownloadDialogComponent } from './download-dialog.component';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-employee',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatInputModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatTooltipModule
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'id','empid','name','email','role','manager','department','status','doj','dol','actions'
  ];

  dataSource = new MatTableDataSource<Employee>([]);
  searchName = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

 ngOnInit() {

  // ✅ Set filter logic ONCE
  this.dataSource.filterPredicate = (data: Employee, filter: string) => {
    const term = filter.trim().toLowerCase();
    return (
      (data.empid || '').toLowerCase().includes(term) ||
      (data.name || '').toLowerCase().includes(term) ||
      (data.email || '').toLowerCase().includes(term) ||
      (data.department?.name || '').toLowerCase().includes(term) ||
      (data.role?.role || '').toLowerCase().includes(term) ||
      (data.status || '').toLowerCase().includes(term)
    );
  };

  this.loadEmployees();
}

  ngAfterViewInit() {
    // ✅ Correct place to assign paginator
    this.dataSource.paginator = this.paginator;
  }

  loadEmployees() {
    this.employeeService.getAll().subscribe(res => {
      this.dataSource.data = res;
    });
  }

  applySearch() {
  const value = this.searchName.trim().toLowerCase();
  this.dataSource.filter = value;

  // ✅ VERY IMPORTANT
  if (this.dataSource.paginator) {
    this.dataSource.paginator.firstPage();
  }
}

  openAddEmployee() {

  const ref = this.dialog.open(EmployeeDialogComponent, {

    width: '600px',
    maxWidth: '90vw',
    panelClass: 'employee-dialog-container'

  });

  ref.afterClosed().subscribe(res => {

    if (res) {

      this.employeeService.add(res).subscribe(() => {

        this.showSuccess('Added');
        this.loadEmployees();

      });

    }

  });

}

openEditEmployee(emp: Employee) {

  const ref = this.dialog.open(EmployeeDialogComponent, {

    width: '600px',
    maxWidth: '90vw',
    panelClass: 'employee-dialog-container',
    data: emp

  });

  ref.afterClosed().subscribe(res => {

    if (res) {

      this.employeeService.update(emp.id!, res).subscribe(() => {

        this.showSuccess('Updated');
        this.loadEmployees();

      });

    }

  });

}

  deleteEmployee(id: number) {
    if (!confirm('Delete?')) return;

    this.employeeService.delete(id).subscribe(() => {
      this.showSuccess('Deleted');
      this.loadEmployees();
    });
  }

  viewProfile(emp: Employee) {
    this.router.navigate(['/app/profile', emp.email]);
  }

  openUploadDialog() {
    const ref = this.dialog.open(UploadDialogComponent, { width: '650px' });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadEmployees();
    });
  }

  openDownloadDialog() {
  this.dialog.open(DownloadDialogComponent, {
    panelClass: 'custom-dialog'
  });
}

  showSuccess(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 3000 });
  }
  
  
}