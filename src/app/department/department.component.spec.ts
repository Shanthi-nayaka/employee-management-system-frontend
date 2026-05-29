import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DepartmentComponent } from './department.component';
import { DepartmentService } from '../services/department.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('DepartmentComponent', () => {
  let component: DepartmentComponent;
  let fixture: ComponentFixture<DepartmentComponent>;

  const mockDepartments = [
    { id: 1, depcode: 'HR01', name: 'HR', description: 'Human Resource' },
    { id: 2, depcode: 'AD01', name: 'Admin', description: 'Administration' }
  ];

  const mockService = {
    getAll: vi.fn().mockReturnValue(of(mockDepartments)),
    create: vi.fn().mockReturnValue(of(mockDepartments[0])),
    update: vi.fn().mockReturnValue(of({})),
    delete: vi.fn().mockReturnValue(of({}))
  };

  const mockDialog = {
    open: vi.fn().mockReturnValue({
      afterClosed: () => of(null)
    })
  };

  const mockSnack = {
    open: vi.fn()
  };

  beforeEach(async () => {
  await TestBed.configureTestingModule({
    imports: [DepartmentComponent, NoopAnimationsModule]
  })
  .overrideComponent(DepartmentComponent, {
    add: {
      providers: [
        { provide: DepartmentService, useValue: mockService },
        { provide: MatDialog, useValue: mockDialog },
        { provide: MatSnackBar, useValue: mockSnack }
      ]
    }
  })
  .compileComponents();

  fixture = TestBed.createComponent(DepartmentComponent);
  component = fixture.componentInstance;
  fixture.detectChanges();
});


  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should load departments on init', () => {
    expect(mockService.getAll).toHaveBeenCalled();
    expect(component.dataSource.data.length).toBe(2);
  });

  it('should apply search filter', () => {
    component.searchName = 'hr';
    component.applySearch();
    expect(component.dataSource.filter).toBe('hr');
  });

  it('should open add dialog', () => {
  const spy = vi.spyOn(component['dialog'], 'open').mockReturnValue({
    afterClosed: () => of(null)
  } as any);

  component.openAddDepartment();

  expect(spy).toHaveBeenCalled();
});

  it('should delete department when confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.deleteDepartment(1);

    expect(mockService.delete).toHaveBeenCalledWith(1);
  });

  it('should show snackbar on load error', () => {
    mockService.getAll.mockReturnValueOnce(
      throwError(() => new Error('Error'))
    );

    component.loadDepartments();

    expect(mockSnack.open).toHaveBeenCalledWith(
      'Failed to load departments',
      'Close',
      { duration: 3000 }
    );
  });

  it('should show snackbar on create success', () => {
    mockDialog.open.mockReturnValue({
      afterClosed: () => of(mockDepartments[0])
    });

    component.openAddDepartment();

    expect(mockService.create).toHaveBeenCalled();
  });
});
