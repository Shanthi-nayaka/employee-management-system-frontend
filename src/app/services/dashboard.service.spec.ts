import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;
  let httpMock: HttpTestingController;

  const baseUrl = 'http://localhost:8080/api/dashboard';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DashboardService]
    });

    service = TestBed.inject(DashboardService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending requests
  });

  // =====================================
  // getTotalEmployees
  // =====================================

  it('should fetch total employees', () => {
    service.getTotalEmployees().subscribe(res => {
      expect(res).toBe(25);
    });

    const req = httpMock.expectOne(`${baseUrl}/summary`);
    expect(req.request.method).toBe('GET');

    req.flush(25);
  });

  // =====================================
  // getTotalDepartments
  // =====================================

  it('should fetch total departments', () => {
    service.getTotalDepartments().subscribe(res => {
      expect(res).toBe(5);
    });

    const req = httpMock.expectOne(`${baseUrl}/summary`);
    expect(req.request.method).toBe('GET');

    req.flush(5);
  });

  // =====================================
  // getEmployeesByDepartment
  // =====================================

  it('should fetch employees grouped by department', () => {
    const mockData = {
      HR: 5,
      IT: 10
    };

    service.getEmployeesByDepartment().subscribe(res => {
      expect(res).toEqual(mockData);
    });

    const req = httpMock.expectOne(`${baseUrl}/employees-by-department`);
    expect(req.request.method).toBe('GET');

    req.flush(mockData);
  });
});
