import { describe, it, expect, beforeEach } from 'vitest';
import { Component } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatTabsModule } from '@angular/material/tabs';

import { ConfigurationComponent } from './configuration.component';


// ✅ Mock Employee Component
@Component({
  selector: 'app-employee',
  standalone: true,
  template: '<p>Mock Employee</p>'
})
class MockEmployeeComponent {}


// ✅ Mock Department Component
@Component({
  selector: 'app-department',
  standalone: true,
  template: '<p>Mock Department</p>'
})
class MockDepartmentComponent {}

describe('ConfigurationComponent (Vitest)', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MatTabsModule,
        NoopAnimationsModule,
        MockEmployeeComponent,
        MockDepartmentComponent
      ]
    })
    .overrideComponent(ConfigurationComponent, {
      set: {
        imports: [
          MatTabsModule,
          MockEmployeeComponent,
          MockDepartmentComponent
        ]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should render two tabs', () => {
    const labels = fixture.nativeElement.querySelectorAll('.mat-mdc-tab');
    expect(labels.length).toBe(2);
  });

  it('should render Employee component by default', () => {
    const employee = fixture.nativeElement.querySelector('app-employee');
    expect(employee).toBeTruthy();
  });
});



