import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeDialogComponent } from './employee-dialog.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EmployeeService } from './employee.service';
import { DepartmentService } from '../services/department.service';
import { of } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('EmployeeDialogComponent', () => {
  let component: EmployeeDialogComponent;
  let fixture: ComponentFixture<EmployeeDialogComponent>;

  const mockDialogRef = {
    close: vi.fn()
  };

  const mockDepartmentService = {
    getAll: vi.fn().mockReturnValue(
      of([
        { id: 1, name: 'HR' },
        { id: 2, name: 'Admin' }
      ])
    )
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDialogComponent, NoopAnimationsModule],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: null },
        { provide: EmployeeService, useValue: {} },
        { provide: DepartmentService, useValue: mockDepartmentService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create dialog component', () => {
    expect(component).toBeTruthy();
  });

  it('should load departments on init', () => {
    expect(mockDepartmentService.getAll).toHaveBeenCalled();
    expect(component.departments.length).toBe(2);
  });

  it('should close dialog when close() called', () => {
    component.close();
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  it('should close dialog with payload when save() called', () => {
    component.employee = {
      id: 1,
      empid: 'EMP01',
      name: 'Test',
      email: 'test@mail.com',
      departmentId: 1
    };

    component.save();

    expect(mockDialogRef.close).toHaveBeenCalledWith({
      empid: 'EMP01',
      name: 'Test',
      email: 'test@mail.com',
      departmentId: 1
    });
  });
});
