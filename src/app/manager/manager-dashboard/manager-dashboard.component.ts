import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ManagerService } from '../../features/manager/manager.service';

import {
  MatSnackBar,
  MatSnackBarModule
} from '@angular/material/snack-bar';

@Component({
  selector: 'app-manager-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    MatSnackBarModule,
    FormsModule
  ],

  templateUrl: './manager-dashboard.component.html',

  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent
implements OnInit {

  // =========================================
  // LEAVES
  // =========================================

  leaves: any[] = [];

  // =========================================
  // TEAM MEMBERS
  // =========================================

  teamMembers: any[] = [];

  // =========================================
  // DASHBOARD DATA
  // =========================================

  dashboardData: any = {

    totalMembers: 0,

    activeMembers: 0,
    

    pendingLeaves: 0,

    approvedLeaves: 0,

    rejectedLeaves: 0
  };

  // =========================================
  // LOADING
  // =========================================

  loading = false;

  // =========================================
  // MANAGER
  // =========================================

  managerEmpId = '';

  // =========================================
  // CARDS
  // =========================================

  pendingCount = 0;

  approvedCount = 0;

  rejectedCount = 0;
  inactiveMembers = 0;

  // =========================================
  // FILTERS
  // =========================================

  searchText = '';

  selectedStatus = 'ALL';

  filteredLeaves: any[] = [];
  selectedEmployee: any = null;
sidePanelOpen = false;
rejectPopupOpen = false;

selectedLeaveId: number | null = null;

rejectRemark = '';

  // =========================================
  // CONSTRUCTOR
  // =========================================

  constructor(

    private managerService: ManagerService,

    private snackBar: MatSnackBar

  ) {}

  // =========================================
  // INIT
  // =========================================

  ngOnInit(): void {

    this.managerEmpId =
      localStorage.getItem('empid') || '';

    this.loadDashboard();
  }

  // =========================================
  // LOAD ALL DATA
  // =========================================

  loadDashboard() {

    this.loading = true;

    // LOAD LEAVES

    this.managerService
      .getManagerLeaves(this.managerEmpId)
      .subscribe({

        next: (res) => {

          // ================= SORT
          // PENDING FIRST
          // =================

          this.leaves = res.sort((a: any, b: any) => {

            if (
              a.status === 'PENDING' &&
              b.status !== 'PENDING'
            ) {
              return -1;
            }

            if (
              a.status !== 'PENDING' &&
              b.status === 'PENDING'
            ) {
              return 1;
            }

            return b.id - a.id;
          });

          this.filteredLeaves = [...this.leaves];

          this.calculateCards();

          this.loading = false;
        },

        error: (err) => {

          console.error(err);

          this.loading = false;
        }
      });

    // =========================================
    // LOAD TEAM MEMBERS
    // =========================================

    this.managerService
  .getManagerEmployees(this.managerEmpId)
  .subscribe({

    next: (res) => {

      this.teamMembers = res;

      this.dashboardData.totalMembers =
        res.length;

      this.dashboardData.activeMembers =
        res.filter(
          (x: any) =>
            x.status &&
            x.status.trim().toLowerCase() === 'active'
        ).length;

      this.inactiveMembers =
        res.filter(
          (x: any) =>
            x.status &&
            x.status.trim().toLowerCase() === 'inactive'
        ).length;
    },

    error: (err) => {

      console.error(err);
    }
  });
  }

  // =========================================
  // CALCULATE CARDS
  // =========================================

  calculateCards() {

    this.pendingCount =
      this.leaves.filter(
        x => x.status === 'PENDING'
      ).length;

    this.approvedCount =
      this.leaves.filter(
        x => x.status === 'APPROVED'
      ).length;

    this.rejectedCount =
      this.leaves.filter(
        x => x.status === 'REJECTED'
      ).length;

    this.dashboardData.pendingLeaves =
      this.pendingCount;

    this.dashboardData.approvedLeaves =
      this.approvedCount;

    this.dashboardData.rejectedLeaves =
      this.rejectedCount;
  }
  openEmployeeView(empId: string) {

  this.managerService.getEmployeeSideView(empId)
    .subscribe({
      next: (res) => {
        this.selectedEmployee = res;
        this.sidePanelOpen = true;
      },
      error: (err) => {
        console.error(err);
      }
    });
}
closeSidePanel() {
  this.sidePanelOpen = false;
  this.selectedEmployee = null;
}

  // =========================================
  // FILTER LEAVES
  // =========================================

  filterLeaves() {

    this.filteredLeaves =
      this.leaves.filter((leave) => {

        const matchesSearch =

          leave.employeeName
            ?.toLowerCase()
            .includes(
              this.searchText.toLowerCase()
            )

          ||

          leave.employeeEmail
            ?.toLowerCase()
            .includes(
              this.searchText.toLowerCase()
            );

        const matchesStatus =

          this.selectedStatus === 'ALL'

          ||

          leave.status === this.selectedStatus;

        return matchesSearch && matchesStatus;
      });
  }

  // =========================================
  // APPROVE
  // =========================================

  approveLeave(
    id: number,
    employeeEmail: string
  ) {

    this.managerService
      .approveLeave(
        id,
        this.managerEmpId
      )
      .subscribe({

        next: () => {

          localStorage.setItem(

            'leaveNotification',

            `Your leave request has been APPROVED`
          );

          this.snackBar.open(

            'Leave Approved',

            'Close',

            {
              duration: 3000
            }
          );

          this.loadDashboard();
        },

        error: (err) => {

          console.error(err);
        }
      });
  }

  // =========================================
  // REJECT
  // =========================================

  // =========================================
// OPEN REJECT POPUP
// =========================================

openRejectPopup(id: number) {

  this.selectedLeaveId = id;

  this.rejectPopupOpen = true;
}

closeRejectPopup() {

  this.rejectPopupOpen = false;

  this.rejectRemark = '';
}

// =========================================
// FINAL REJECT
// =========================================

confirmRejectLeave() {

  if (!this.rejectRemark.trim()) {

    this.snackBar.open(

      'Please enter reject reason',

      'Close',

      {
        duration: 3000
      }
    );

    return;
  }

  this.managerService
    .rejectLeave(

      this.selectedLeaveId!,

      this.managerEmpId,

      this.rejectRemark

    )
    .subscribe({

      next: () => {

        this.snackBar.open(

          'Leave Rejected',

          'Close',

          {
            duration: 3000
          }
        );

        this.closeRejectPopup();

        this.loadDashboard();
      },

      error: (err) => {

        console.error(err);
      }
    });
}
}