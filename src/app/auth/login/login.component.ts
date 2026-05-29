import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private router: Router,
    private snack: MatSnackBar,
    private auth: AuthService
  ) {}

  /*
  ==================================================
  OLD CUSTOM LOGIN DISABLED
  Now login handled by Keycloak page.
  No need Angular email/password login.
  ==================================================

  login() {
    const payload = {
      email: this.email,
      password: this.password
    };

    this.auth.login(payload).subscribe({
      next: (res: any) => {

        localStorage.setItem('email', res.email);
        localStorage.setItem('role', res.role);
        localStorage.setItem('userId', res.userId);

        if (res.role === 'Admin') {
          this.router.navigate(['/app/dashboard']);
        } else {
          this.router.navigate(['/app/profile']);
        }
      },
      error: () => {
        this.snack.open('Invalid email or password', 'Close', { duration: 2000 });
      }
    });
  }

  */
}