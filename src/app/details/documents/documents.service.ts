import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Documents } from './documents.model';

@Injectable({ providedIn: 'root' })
export class DocumentsService {

  private api = 'http://localhost:8081/api/documents';

  constructor(private http: HttpClient) {}

  // GET BY EMAIL
  getDocumentsByEmail(email: string): Observable<Documents[]> {
    return this.http.get<Documents[]>(`${this.api}/email/${email}`);
  }

  // UPLOAD BY EMAIL
  uploadDocumentByEmail(formData: FormData) {
    return this.http.post(`${this.api}/upload/email`, formData);
  }

  // DOWNLOAD
  downloadDocument(docId: number) {
    return this.http.get(`${this.api}/download/${docId}`, {
      responseType: 'blob'
    });
  }

  // DELETE
  deleteDocument(docId: number) {
    return this.http.delete(`${this.api}/${docId}`);
  }

}