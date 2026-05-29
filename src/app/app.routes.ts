import { Routes } from '@angular/router';

import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ConfigurationComponent } from './configuration/configuration.component';
import { EmployeeComponent } from './employee/employee.component';
import { DepartmentComponent } from './department/department.component';
import { AdminAttendanceComponent }
from './features/attendance/admin-attendance/admin-attendance.component';
import { ManagerDashboardComponent }
from './manager/manager-dashboard/manager-dashboard.component';



import { AuthGuard } from './auth/auth.guard';
import { LoginRedirectComponent } from './auth/login-redirect.component';

export const routes: Routes = [

  // =====================================
  // OLD PAGES DISABLED
  // Keycloak handles login/reset
  // =====================================

  /*
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register.component')
      .then(m => m.RegisterComponent)
  }
  */

  {
    path: 'login',
    redirectTo: ''
  },

  {
    path: 'forgot-password',
    redirectTo: ''
  },

  // =====================================
  // ROOT
  // decides admin/user redirect
  // =====================================
  {
    path: '',
    component: LoginRedirectComponent
  },

  // =====================================
  // MAIN APP
  // =====================================
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],

    children: [

      // ================= ADMIN =================

      {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [AuthGuard],
        data: { role: 'Admin' }
      },

      {
        path: 'configuration',
        component: ConfigurationComponent,
        canActivate: [AuthGuard],
        data: { role: 'Admin' }
      },

      {
        path: 'employees',
        component: EmployeeComponent,
        canActivate: [AuthGuard],
        data: { role: 'Admin' }
      },

      {
        path: 'departments',
        component: DepartmentComponent,
        canActivate: [AuthGuard],
        data: { role: 'Admin' }
      },

      // ================= USER + ADMIN =================

      {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [AuthGuard]
      },

      {
        path: 'profile/:email',
        component: ProfileComponent,
        canActivate: [AuthGuard]
      },

      // =====================================
      // DEFAULT INSIDE APP
      // =====================================
      {
        path: '',
        component: LoginRedirectComponent
      },
      {
  path: 'attendance',
  loadComponent: () =>
    import('./features/attendance/attendance.component')
      .then(m => m.AttendanceComponent)
},
{
  path: 'admin-attendance',
  component: AdminAttendanceComponent
},
{
  path: 'manager-dashboard',
  component: ManagerDashboardComponent,
  canActivate: [AuthGuard]
},


      

    ]
  },

  // =====================================
  // FALLBACK
  // =====================================
  {
    path: '**',
    redirectTo: ''
  }
  

];




