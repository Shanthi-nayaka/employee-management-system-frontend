/*import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeComponent } from './employee.component';
import { EmployeeService } from './employee.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('EmployeeComponent', () => {
  let component: EmployeeComponent;
  let fixture: ComponentFixture<EmployeeComponent>;

  const mockEmployeeService = {
    getAll: vi.fn().mockReturnValue(
      of([
        {
          id: 1,
          empid: 'EMP01',
          name: 'Test',
          email: 'test@mail.com',
          department: { id: 1, name: 'HR' }
        }
      ])
    ),
    add: vi.fn().mockReturnValue(of({})),
    update: vi.fn().mockReturnValue(of({})),
    delete: vi.fn().mockReturnValue(of({}))
  };

  const mockDialog = {
    open: vi.fn().mockReturnValue({
      afterClosed: () => of(null)
    })
  };

  const mockSnackBar = {
    open: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeComponent, NoopAnimationsModule],
      providers: [
        { provide: EmployeeService, useValue: mockEmployeeService },
        { provide: MatDialog, useValue: mockDialog },
        { provide: MatSnackBar, useValue: mockSnackBar }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create employee component', () => {
    expect(component).toBeTruthy();
  });

  it('should load employees on init', () => {
    expect(mockEmployeeService.getAll).toHaveBeenCalled();
    expect(component.dataSource.data.length).toBe(1);
  });

  it('should apply search filter', () => {
    component.searchName = 'test';
    component.applySearch();
    expect(component.dataSource.filter).toBe('test');
  });

  it('should delete employee when confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.deleteEmployee(1);

    expect(mockEmployeeService.delete).toHaveBeenCalledWith(1);
  });

  it('should show success snackbar', () => {
    component.showSuccess('Success');
    expect(mockSnackBar.open).toHaveBeenCalled();
  });

  it('should show error snackbar', () => {
    component.showError('Error');
    expect(mockSnackBar.open).toHaveBeenCalled();
  });



  // --------------------------------
  // FILTER
  // --------------------------------
  
});        */

