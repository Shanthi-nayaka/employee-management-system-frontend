import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

import { EmployeeService }
from '../employee/employee.service';

@Component({
  standalone: true,
  template: ''
})
export class LoginRedirectComponent implements OnInit {

  constructor(
    private auth: AuthService,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

ngOnInit(): void {

  // GET EMAIL

  const email = this.auth.getEmail();

  console.log('Logged user email:', email);

  // LOGIN CHECK

  if (!email) {

    this.auth.login();

    return;
  }

  // GET EMPLOYEE DETAILS

  this.employeeService
    .getAll()
    .subscribe({

      next: (employees) => {

        const currentEmployee =
          employees.find(
            x => x.email === email
          );

        // STORE EMPID

        if (currentEmployee) {

          localStorage.setItem(
            'empid',
            currentEmployee.empid
          );

          console.log(
            'EMPID SAVED',
            currentEmployee.empid
          );
        }

        // ADMIN

        if (this.auth.hasRole('ADMIN')) {

          this.router.navigate([
            '/app/dashboard'
          ]);
        }

        // USER

        else {

          this.router.navigate([
            '/app/profile',
            email
          ]);
        }
      },

      error: () => {

        this.router.navigate([
          '/app/profile',
          email
        ]);
      }
    });
}
}