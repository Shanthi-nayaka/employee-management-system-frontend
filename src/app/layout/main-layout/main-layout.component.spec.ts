import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { MainLayoutComponent } from './main-layout.component';
import { AuthService } from '../../auth/auth.service';

describe('MainLayoutComponent (Vitest)', () => {
  let component: MainLayoutComponent;
  let fixture: ComponentFixture<MainLayoutComponent>;
  let router: Router;

  const authServiceMock = {
    logout: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MainLayoutComponent,   // standalone component
        RouterTestingModule    // ✅ proper router support
      ],
      providers: [
        { provide: AuthService, useValue: authServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MainLayoutComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    fixture.detectChanges();
  });

  // =========================================
  // Component Creation
  // =========================================

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  // =========================================
  // logout() method
  // =========================================

  it('should call auth.logout and navigate to login', () => {
    const navigateSpy = vi.spyOn(router, 'navigate');

    component.logout();

    expect(authServiceMock.logout).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/login']);
  });

  // =========================================
  // Button Click Test
  // =========================================

  it('should call logout() when logout button is clicked', () => {
    const spy = vi.spyOn(component, 'logout');

    const button = fixture.debugElement.query(By.css('.logout'));
    button.triggerEventHandler('click', null);

    expect(spy).toHaveBeenCalled();
  });

  // =========================================
  // Sidebar Links Exist
  // =========================================

  it('should render sidebar navigation links', () => {
    const links = fixture.debugElement.queryAll(By.css('aside a'));
    expect(links.length).toBe(3);
  });
});

