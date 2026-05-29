import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../auth.service';

/*@Component({
  standalone: true,
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule, RouterModule, MatSnackBarModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  email = '';
  newPassword = '';
  confirmPassword = '';

  constructor(
    private auth: AuthService,
    private snack: MatSnackBar,
    private router: Router
  ) {}

  submit() {
    const payload = {
      email: this.email,
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    };

    this.auth.forgotPassword(payload).subscribe({
  next: () => {
    this.snack.open('Password updated successfully', 'OK', { duration: 2500 });
    this.router.navigate(['/login']);
  },
  error: (err) => {
    // 🧩 THIS IS THE FIX
    if (err.status === 200) {
      this.snack.open('Password updated successfully', 'OK', { duration: 2500 });
      this.router.navigate(['/login']);
    } else {
      const msg = err?.error?.message || 'Reset failed';
      this.snack.open(msg, 'Close', { duration: 2500 });
    }
  }
});


  }
} */
