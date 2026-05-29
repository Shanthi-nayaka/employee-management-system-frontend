import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ProfileService } from './profile.service';

describe('ProfileService', () => {
  let service: ProfileService;
  let httpMock: HttpTestingController;

  const baseUrl = 'http://localhost:8080/api/profile';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProfileService]
    });

    service = TestBed.inject(ProfileService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // =====================================
  // getProfile
  // =====================================

  it('should fetch profile by email', () => {
    const email = 'test@example.com';
    const mockProfile = { name: 'Test User' };

    service.getProfile(email).subscribe(res => {
      expect(res).toEqual(mockProfile);
    });

    const req = httpMock.expectOne(`${baseUrl}/${email}`);
    expect(req.request.method).toBe('GET');

    req.flush(mockProfile);
  });

  // =====================================
  // updateProfile
  // =====================================

  it('should update profile', () => {
    const email = 'test@example.com';
    const data = { name: 'Updated User' };

    service.updateProfile(email, data).subscribe(res => {
      expect(res).toEqual(data);
    });

    const req = httpMock.expectOne(`${baseUrl}/${email}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(data);

    req.flush(data);
  });

  // =====================================
  // uploadPhoto
  // =====================================

  it('should upload photo', () => {
    const email = 'test@example.com';
    const file = new File(['dummy'], 'photo.png', { type: 'image/png' });

    service.uploadPhoto(email, file).subscribe();

    const req = httpMock.expectOne(
      `http://localhost:8080/api/profile/${email}/photo`
    );

    expect(req.request.method).toBe('PUT');
    expect(req.request.body instanceof FormData).toBe(true);

    req.flush({});
  });

  // =====================================
  // deletePhoto
  // =====================================

  it('should delete photo', () => {
    const email = 'test@example.com';

    service.deletePhoto(email).subscribe();

    const req = httpMock.expectOne(
      `http://localhost:8080/api/profile/${email}/photo`
    );

    expect(req.request.method).toBe('DELETE');

    req.flush({});
  });
});
