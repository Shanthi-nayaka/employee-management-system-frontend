import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
  provideHttpClient,
  withInterceptors,
  
} from '@angular/common/http';

import { importProvidersFrom } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import Keycloak from 'keycloak-js';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

import { authInterceptor } from './app/interceptors/auth.interceptor';

// =====================================
// KEYCLOAK CONFIG
// =====================================
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'employee-realm',
  clientId: 'employee-frontend'
});

// =====================================
// INIT
// =====================================
keycloak.init({

  // Login page only when protected route is opened
  onLoad: 'check-sso',

  pkceMethod: 'S256',
  checkLoginIframe: false

}).then(() => {

  // =====================================
  // STORE LOGIN DATA
  // =====================================
  if (keycloak.authenticated) {

    localStorage.setItem(
      'token',
      keycloak.token || ''
    );

    localStorage.setItem(
      'email',
      keycloak.tokenParsed?.['email'] || ''
    );

    localStorage.setItem(
      'username',
      keycloak.tokenParsed?.['preferred_username'] || ''
    );
  }

  // =====================================
  // AUTO TOKEN REFRESH
  // =====================================
  setInterval(() => {

    if (!keycloak.authenticated) {
      return;
    }

    keycloak.updateToken(60)
      .then((refreshed) => {

        if (refreshed) {

          localStorage.setItem(
            'token',
            keycloak.token || ''
          );

          localStorage.setItem(
            'email',
            keycloak.tokenParsed?.['email'] || ''
          );

          console.log('Token refreshed');
        }

      })
      .catch(() => {

        console.log('Refresh failed');
        keycloak.login();

      });

  }, 30000);

  // =====================================
  // START ANGULAR
  // =====================================
  bootstrapApplication(AppComponent, {
    providers: [

      provideRouter(routes),

      provideAnimations(),
      provideNativeDateAdapter(),


      provideHttpClient(
        withInterceptors([authInterceptor])
      ),

      importProvidersFrom(
        FormsModule,
        ReactiveFormsModule,
        
      ),

      {
        provide: 'KEYCLOAK',
        useValue: keycloak
      }

    ]
  });

}).catch(err => console.error(err));