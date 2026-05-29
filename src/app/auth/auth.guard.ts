import { Injectable } from '@angular/core';

import {
  CanActivate,
  ActivatedRouteSnapshot,
  Router
} from '@angular/router';

import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    // ================= LOGIN CHECK =================

    if (!this.auth.isLoggedIn()) {

      this.auth.login();

      return false;
    }

    const expectedRole = route.data['role'];

    // ================= ADMIN ONLY =================

    if (expectedRole === 'Admin') {

      if (!this.auth.hasRole('ADMIN')) {

        this.router.navigate(['/app/profile']);

        return false;
      }
    }

    // ================= ALLOW =================

    return true;
  }
}