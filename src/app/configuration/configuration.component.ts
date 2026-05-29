import { Component } from '@angular/core';


import { EmployeeComponent } from '../employee/employee.component';
import { DepartmentComponent } from '../department/department.component';
import { MatTabsModule } from '@angular/material/tabs';



@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [
    MatTabsModule,
    EmployeeComponent,
    DepartmentComponent
  ],

  templateUrl: './configuration.component.html',
  styleUrl: './configuration.component.css'
})
export class ConfigurationComponent {}
