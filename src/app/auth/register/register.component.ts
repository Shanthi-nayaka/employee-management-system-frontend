// register.component.ts

/*import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatSnackBarModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  loading = false;

  constructor(
    private router: Router,
    private snack: MatSnackBar,
    private auth: AuthService
  ) {}

  register() {

    const payload = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.loading = true;

    this.auth.register(payload).subscribe({
      next: () => {

        this.loading = false;

        this.snack.open(
          'Registered successfully. Please login.',
          'OK',
          { duration: 2500 }
        );

        // Keycloak login page
        this.auth.login();
      },

      error: (err: any) => {

        this.loading = false;

        const msg =
          err?.error?.message ||
          'Registration failed';

        this.snack.open(msg, 'Close', {
          duration: 2500
        });
      }
    });
  }
} */


