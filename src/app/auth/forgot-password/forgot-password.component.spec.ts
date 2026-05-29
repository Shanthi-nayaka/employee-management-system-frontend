import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ForgotPasswordComponent } from './forgot-password.component';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';

describe('ForgotPasswordComponent (Vitest)', () => {
  let component: ForgotPasswordComponent;
  let fixture: ComponentFixture<ForgotPasswordComponent>;
  let router: Router;

  const authMock = {
    forgotPassword: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ForgotPasswordComponent,
        RouterTestingModule.withRoutes([]),
        NoopAnimationsModule
      ],
      providers: [
        { provide: AuthService, useValue: authMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ForgotPasswordComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should call auth service and show success message', () => {
    authMock.forgotPassword.mockReturnValue(of({}));

    component.email = 'test@mail.com';
    component.newPassword = '123';
    component.confirmPassword = '123';

    const snackSpy = vi.spyOn((component as any).snack, 'open');
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.submit();

    expect(authMock.forgotPassword).toHaveBeenCalledWith({
      email: 'test@mail.com',
      newPassword: '123',
      confirmPassword: '123'
    });

    expect(snackSpy).toHaveBeenCalledWith(
      'Password updated successfully',
      'OK',
      { duration: 2500 }
    );

    expect(navigateSpy).toHaveBeenCalledWith(['/login']);
  });

  it('should handle error with status 200', () => {
    authMock.forgotPassword.mockReturnValue(
      throwError(() => ({ status: 200 }))
    );

    const snackSpy = vi.spyOn((component as any).snack, 'open');
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.submit();

    expect(snackSpy).toHaveBeenCalledWith(
      'Password updated successfully',
      'OK',
      { duration: 2500 }
    );

    expect(navigateSpy).toHaveBeenCalledWith(['/login']);
  });

  it('should show error message from backend', () => {
    authMock.forgotPassword.mockReturnValue(
      throwError(() => ({
        status: 400,
        error: { message: 'Invalid email' }
      }))
    );

    const snackSpy = vi.spyOn((component as any).snack, 'open');

    component.submit();

    expect(snackSpy).toHaveBeenCalledWith(
      'Invalid email',
      'Close',
      { duration: 2500 }
    );
  });

  it('should show default error message', () => {
    authMock.forgotPassword.mockReturnValue(
      throwError(() => ({ status: 500 }))
    );

    const snackSpy = vi.spyOn((component as any).snack, 'open');

    component.submit();

    expect(snackSpy).toHaveBeenCalledWith(
      'Reset failed',
      'Close',
      { duration: 2500 }
    );
  });
});


