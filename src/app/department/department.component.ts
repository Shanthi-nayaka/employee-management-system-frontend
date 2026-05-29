import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';

import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';
import { DepartmentDialogComponent } from './department-dialog/department-dialog.component';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-department',
  standalone: true,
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
    MatMenuModule,
    MatTooltipModule
  ],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent implements OnInit {

  displayedColumns = ['id', 'depcode', 'name', 'description', 'actions'];

  dataSource = new MatTableDataSource<Department>();
  searchName = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: DepartmentService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.service.getAll().subscribe({
      next: res => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.applySearch();
      },
      error: () => {
        this.snack.open('Failed to load departments', 'Close', { duration: 3000 });
      }
    });
  }

  applySearch(): void {
    this.dataSource.filter = this.searchName.trim().toLowerCase();
  }

  openAddDepartment(): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '420px',
      panelClass: 'employee-dialog-panel'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      this.service.create(result).subscribe({
        next: saved => {
          this.dataSource.data = [saved, ...this.dataSource.data];
          this.snack.open('Department added successfully', 'Close', { duration: 3000 });
        },
        error: () => {
          this.snack.open('Failed to add department', 'Close', { duration: 3000 });
        }
      });
    });
  }

  editDepartment(dept: Department): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '420px',
      panelClass: 'employee-dialog-panel',
      data: dept
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      this.service.update(dept.id!, result).subscribe({
        next: () => {
          this.loadDepartments();
          this.snack.open('Department updated successfully', 'Close', { duration: 3000 });
        },
        error: () => {
          this.snack.open('Failed to update department', 'Close', { duration: 3000 });
        }
      });
    });
  }

  deleteDepartment(id: number): void {
    if (!confirm('Delete department?')) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter(d => d.id !== id);
        this.snack.open('Department deleted successfully', 'Close', { duration: 3000 });
      },
      error: () => {
        this.snack.open('Failed to delete department', 'Close', { duration: 3000 });
      }
    });
  }
  downloadDepartments() {
  this.service.download().subscribe(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'departments.xlsx';
    a.click();
    window.URL.revokeObjectURL(url);
  });
}

uploadFile(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.service.upload(file).subscribe({
    next: () => {
      this.snack.open('Upload successful', 'Close', { duration: 3000 });
      this.loadDepartments();
    },
    error: () => {
      this.snack.open('Upload failed', 'Close', { duration: 3000 });
    }
  });
}

}


