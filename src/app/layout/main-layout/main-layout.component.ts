import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { AuthService } from '../../auth/auth.service';
import { ChatBoxComponent } from '../../chat/components/chat-box/chat-box.component';
import { ProfileService } from '../../services/profile.service';
import { EmployeeService }
from '../../employee/employee.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    ChatBoxComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit {

  role: string | null = '';

  // ✅ NEW
  isManager = false;

  isChatOpen = false;

  menuOpen = false;

  userName = '';
  userEmail = '';
  userImage: string | null = null;

  constructor(
    private auth: AuthService,
    private router: Router,
    private profileService: ProfileService,
     private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {

    // ================= ROLE =================

    if (this.auth.hasRole('ADMIN')) {

      this.role = 'Admin';

    } else {

      this.role = 'User';
    }
    const empId =
  localStorage.getItem('empid');

if (empId) {

  this.employeeService
    .getEmployeesByManager(empId)
    .subscribe({

      next: (res) => {

        this.isManager =
          res.length > 0;
      },

      error: () => {

        this.isManager = false;
      }
    });
}

    // ✅ MANAGER CHECK


    // ================= PROFILE =================

    this.profileService.profile$.subscribe(res => {

      if (!res) return;

      this.userName = res.name || this.userName;

      this.userEmail = res.email || this.userEmail;

      this.userImage = res.profileImage
        ? 'data:image/jpeg;base64,' + res.profileImage
        : null;
    });

    this.userEmail =
      this.auth.getEmail() || '';

    this.userName =
      this.userEmail
        ? this.userEmail.split('@')[0]
        : 'User';
  }

  // ================= PROFILE =================

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  getInitials(name: string): string {

    if (!name) return '';

    const parts = name.split(' ');

    return parts.length === 1
      ? parts[0][0].toUpperCase()
      : parts[0][0].toUpperCase() +
          parts[1][0].toUpperCase();
  }

  // ================= NAVIGATION =================

  goToMyProfile() {

    const email =
      this.auth.getEmail();

    if (email) {

      this.router.navigate([
        '/app/profile',
        email
      ]);
    }
  }

  // ================= LOGOUT =================

  logout() {
    this.auth.logout();
  }

  // ================= CHAT =================

  toggleChat() {
    this.isChatOpen = !this.isChatOpen;
  }
}