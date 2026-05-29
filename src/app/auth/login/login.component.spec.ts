import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

describe('LoginComponent (Vitest)', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let router: Router;

  const authMock = {
    login: vi.fn()
  };

  const activatedRouteMock = {
    snapshot: {
      params: {},
      queryParams: {}
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LoginComponent,
        RouterTestingModule.withRoutes([])
      ],
      providers: [
        { provide: AuthService, useValue: authMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should call login service with email and password', () => {
    authMock.login.mockReturnValue(of({}));

    component.email = 'test@mail.com';
    component.password = '123';

    component.login();

    expect(authMock.login).toHaveBeenCalledWith({
      email: 'test@mail.com',
      password: '123'
    });
  });

  it('should show success snackbar on login success', () => {
    authMock.login.mockReturnValue(of({}));

    const snackSpy = vi.spyOn((component as any).snack, 'open');
    const navigateSpy = vi
      .spyOn(router, 'navigate')
      .mockResolvedValue(true);

    component.login();

    expect(snackSpy).toHaveBeenCalledWith(
      'Login successful',
      'OK',
      { duration: 2000 }
    );

    expect(navigateSpy).toHaveBeenCalledWith(['/app/dashboard']);
  });

  it('should show error snackbar on login failure', () => {
    authMock.login.mockReturnValue(
      throwError(() => new Error('Invalid'))
    );

    const snackSpy = vi.spyOn((component as any).snack, 'open');

    component.login();

    expect(snackSpy).toHaveBeenCalledWith(
      'Invalid email or password',
      'Close',
      { duration: 2000 }
    );
  });
});




