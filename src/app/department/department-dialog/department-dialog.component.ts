import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


import { Department } from '../../models/department';

@Component({
  selector: 'app-department-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './department-dialog.component.html',
  styleUrl: './department-dialog.component.css',
})
export class DepartmentDialogComponent implements OnInit {

  department!: Department;

  constructor(
    public dialogRef: MatDialogRef<DepartmentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Department | null
  ) {}

  ngOnInit(): void {
  if (this.data) {
    this.department = { ...this.data };
  } else {
    this.department = {
      depcode: '',
      name: '',
      description: ''
    };
  }



  }

  save(): void {
    this.dialogRef.close(this.department);
  }

  close(): void {
    this.dialogRef.close();
  }
}
