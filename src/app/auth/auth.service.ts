import { Injectable, Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    @Inject('KEYCLOAK') private keycloak: any
  ) {}

  // ==================================
  // OLD REGISTER DISABLED
  // Admin adds employee -> auto user row
  // ==================================

  /*
  register(data: any) {
    return this.http.post(...);
  }
  */

  // ==================================
  // OLD CUSTOM LOGIN DISABLED
  // ==================================

  /*
  login(data: any) {
    return backend login;
  }
  */

  // ==================================
  // KEYCLOAK LOGIN
  // ==================================
  login() {
    this.keycloak.login();
  }

  logout() {

    localStorage.clear();

    this.keycloak.logout({
      redirectUri: 'http://localhost:4200'
    });
  }

  isLoggedIn(): boolean {
    return this.keycloak.authenticated === true;
  }

  getUsername(): string {
    return this.keycloak.tokenParsed?.['preferred_username'];
  }

  getEmail(): string {
    return this.keycloak.tokenParsed?.['email'];
  }

  getRoles(): string[] {
    return this.keycloak.tokenParsed?.realm_access?.roles || [];
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  getToken(): string {
    return this.keycloak.token || '';
  }
}