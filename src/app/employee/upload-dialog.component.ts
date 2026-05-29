import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-upload-dialog',
  standalone: true,
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.css'],
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class UploadDialogComponent {

  selectedFile!: File;
  fileName = '';

  constructor(
    public dialogRef: MatDialogRef<UploadDialogComponent>,
    private employeeService: EmployeeService
  ) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.fileName = file.name;
    }
  }

  upload() {
    if (!this.selectedFile) return;

    this.employeeService.uploadFile(this.selectedFile)
      .subscribe({
        next: () => {
          alert('Upload successful');
          this.dialogRef.close(true);
        },
        error: () => {
          alert('Upload failed');
        }
      });
  }
}