import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeService, Employee } from './employee.service';
import { Department } from '../models/department';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let httpMock: HttpTestingController;

  const api = 'http://localhost:8080/api/employees';
  const deptApi = 'http://localhost:8080/api/departments';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmployeeService]
    });

    service = TestBed.inject(EmployeeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all employees (GET)', () => {
    const mockEmployees: Employee[] = [
      { id: 1, empid: 'EMP01', name: 'John', email: 'john@mail.com' }
    ];

    service.getAll().subscribe(data => {
      expect(data).toEqual(mockEmployees);
    });

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('GET');

    req.flush(mockEmployees);
  });

  it('should add employee (POST) with correct payload', () => {
    const employee: Employee = {
      empid: 'EMP02',
      name: 'Siri',
      email: 'siri@mail.com',
      departmentId: 1
    };

    service.add(employee).subscribe();

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('POST');
 
    // 🔥 IMPORTANT: check payload mapping
    expect(req.request.body).toEqual({
      empid: 'EMP02',
      name: 'Siri',
      email: 'siri@mail.com',
      departmentId: 1
    });

    req.flush(employee);
  });

  it('should update employee (PUT) with correct payload', () => {
    const employee: Employee = {
      empid: 'EMP03',
      name: 'Test',
      email: 'test@mail.com',
      departmentId: 2
    };

    service.update(5, employee).subscribe();

    const req = httpMock.expectOne(`${api}/5`);
    expect(req.request.method).toBe('PUT');

    expect(req.request.body).toEqual({
      empid: 'EMP03',
      name: 'Test',
      email: 'test@mail.com',
      departmentId: 2
    });

    req.flush({});
  });

  it('should delete employee (DELETE)', () => {
    service.delete(3).subscribe();

    const req = httpMock.expectOne(`${api}/3`);
    expect(req.request.method).toBe('DELETE');

    req.flush({});
  });

  it('should fetch departments for dropdown (GET)', () => {
    const mockDepartments: Department[] = [
      { id: 1, depcode: 'HR01', name: 'HR', description: 'Human Resource' }
    ];

    service.getDepartments().subscribe(data => {
      expect(data).toEqual(mockDepartments);
    });

    const req = httpMock.expectOne(deptApi);
    expect(req.request.method).toBe('GET');

    req.flush(mockDepartments);
  });
});
