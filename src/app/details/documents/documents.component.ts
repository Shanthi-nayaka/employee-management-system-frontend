import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentsService } from './documents.service';
import { Documents } from './documents.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  selector: 'app-documents',
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnChanges {

  @Input() email!: string;

  documents: Documents[] = [];
  selectedFile!: File;
  documentName = '';

  constructor(
    private documentsService: DocumentsService,
    private snackBar: MatSnackBar
  ) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['email'] && this.email) {
      this.loadDocuments();
    }

  }

  loadDocuments() {

    this.documentsService.getDocumentsByEmail(this.email)
      .subscribe(res => this.documents = res);

  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  upload() {

    if (!this.selectedFile || !this.documentName) {

      this.snackBar.open('Select document type & file', 'Close', { duration: 2000 });
      return;

    }

    const formData = new FormData();

    formData.append('file', this.selectedFile);
    formData.append('documentName', this.documentName);
    formData.append('email', this.email);

    this.documentsService.uploadDocumentByEmail(formData).subscribe(() => {

      this.snackBar.open('Document uploaded successfully', 'Close', { duration: 3000 });

      this.documentName = '';
      this.loadDocuments();

    });

  }

  download(doc: Documents) {

    if (!doc.id) return;

    this.documentsService.downloadDocument(doc.id)
      .subscribe(blob => {

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');

        a.href = url;
        a.download = doc.fileName || 'file';

        a.click();

      });

  }

  delete(doc: Documents) {

    if (!doc.id) return;

    this.documentsService.deleteDocument(doc.id)
      .subscribe(() => {

        this.snackBar.open('Document deleted', 'Close', { duration: 2000 });
        this.loadDocuments();

      });

  }

}