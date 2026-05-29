import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { ChangeDetectorRef } from '@angular/core';

import { EmployeeService, Employee } from './employee.service';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';
import { RoleService } from '../services/role.service';
import { Role } from '../models/role';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-employee-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatDatepickerModule,   // ✅ NEW
    MatNativeDateModule 
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrl: './employee-dialog.component.css'
})
export class EmployeeDialogComponent implements OnInit {

  employee!: any;
  departments: Department[] = [];
  roles: Role[] = [];
onDojChange() {

    if (

      this.employee.dol &&
      this.employee.doj &&
      this.employee.dol < this.employee.doj

    ) {

      this.employee.dol = null;
    }
  }
  constructor(
    public dialogRef: MatDialogRef<EmployeeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Employee | null,
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private roleService: RoleService,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {

  this.employee = this.data
    ? {
        ...this.data,

        departmentId: this.data.department?.id,

        roleId: this.data.role?.id,

        managerEmpId: this.data.managerEmpId || '',

        doj: this.data.doj
          ? new Date(this.data.doj)
          : null,

        dol: this.data.dol
          ? new Date(this.data.dol)
          : null
      }

    : {

        empid: '',

        name: '',

        email: '',

        managerEmpId: '',

        departmentId: null,

        roleId: null,

        doj: null,

        dol: null
      };

  this.departmentService.getAll().subscribe(res => {

    this.departments = res;

    this.cdr.detectChanges();
  });

  this.roleService.getAll().subscribe(res => {

    this.roles = res;

    this.cdr.detectChanges();
  });
}

  // ✅ format date to yyyy-MM-dd
  formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);

  return `${year}-${month}-${day}`;
}

save(): void {

  // ✅ DOL must be greater than DOJ

  if (

    this.employee.doj &&
    this.employee.dol &&
    this.employee.dol < this.employee.doj

  ) {

    alert(
      'Date of Leaving must be greater than Date of Joining'
    );

    return;
  }

  const payload = {

    empid: this.employee.empid,

    name: this.employee.name,

    email: this.employee.email,

    departmentId: this.employee.departmentId,

    roleId: this.employee.roleId,

    managerEmpId: this.employee.managerEmpId || null,

    doj: this.employee.doj
      ? this.formatDate(this.employee.doj)
      : null,

    dol: this.employee.dol
      ? this.formatDate(this.employee.dol)
      : null
  };

  console.log("PAYLOAD:", payload);

  this.dialogRef.close(payload);
}

  close(): void {
    this.dialogRef.close();
  }
  
}


