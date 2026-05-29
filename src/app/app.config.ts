import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

import { EmployeeComponent } from './employee/employee.component';
import { DepartmentComponent } from './department/department.component';

import { ConfigurationComponent } from './configuration/configuration.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAnimations(),
    provideRouter([
      { path: '', redirectTo: 'config', pathMatch: 'full' },
      { path: 'config', component: ConfigurationComponent },
      { path: 'employees', component: EmployeeComponent },
      { path: 'departments', component: DepartmentComponent }
    ])
  ]
};

