import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DepartmentService } from './department.service';
import { Department } from '../models/department';

describe('DepartmentService', () => {
  let service: DepartmentService;
  let httpMock: HttpTestingController;

  const api = 'http://localhost:8080/api/departments';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DepartmentService]
    });

    service = TestBed.inject(DepartmentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending HTTP calls
    TestBed.resetTestingModule(); // important for Vitest
  });

  it('should get all departments (GET)', () => {
    const mockData: Department[] = [
      { id: 1, depcode: 'HR01', name: 'HR', description: 'Human Resource' }
    ];

    service.getAll().subscribe(data => {
      expect(data).toEqual(mockData);
    });

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('GET');

    req.flush(mockData);
  });

  it('should create department (POST)', () => {
    const newDept: Partial<Department> = {
      depcode: 'IT01',
      name: 'IT',
      description: 'Technology'
    };

    service.create(newDept).subscribe(data => {
      expect(data).toEqual(newDept);
    });

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newDept);

    req.flush(newDept);
  });

  it('should update department (PUT)', () => {
    const updatedDept: Partial<Department> = {
      name: 'Updated'
    };

    service.update(1, updatedDept).subscribe();

    const req = httpMock.expectOne(`${api}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedDept);

    req.flush(updatedDept);
  });

  it('should delete department (DELETE)', () => {
    service.delete(2).subscribe();

    const req = httpMock.expectOne(`${api}/2`);
    expect(req.request.method).toBe('DELETE');

    req.flush({});
  });

  it('should get departments using getDepartments()', () => {
    service.getDepartments().subscribe();

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('GET');

    req.flush([]);
  });
});

