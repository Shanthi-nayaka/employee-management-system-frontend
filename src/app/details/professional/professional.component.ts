import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProfessionalService } from './professional.service';
import { Professional } from './professional.model';

@Component({
  standalone: true,
  selector: 'app-professional',
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './professional.component.html',
  styleUrls: ['./professional.component.css']
})
export class ProfessionalComponent implements OnChanges {

  @Input() email!: string;

  professional: Professional = {};
  originalProfessional: Professional = {};

  editing = false;
  isNewRecord = false;

  constructor(
    private professionalService: ProfessionalService,
    private snackBar: MatSnackBar
  ) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['email'] && this.email) {

      this.professionalService.getProfessionalByEmail(this.email).subscribe({

        next: (res) => {

          if (res) {
            this.professional = res;
            this.originalProfessional = JSON.parse(JSON.stringify(res));
            this.isNewRecord = false;
          }

        },

        error: () => {
          this.professional = {};
          this.isNewRecord = true;
        }

      });

    }

  }

  enableEdit() {
    this.editing = true;
  }

  cancelEdit() {

    this.professional = JSON.parse(JSON.stringify(this.originalProfessional));
    this.editing = false;

    this.snackBar.open('Changes cancelled', 'Close', { duration: 2000 });

  }

  save() {

    if (!this.email) return;

    if (this.isNewRecord) {

      this.professionalService.createProfessional(this.professional).subscribe({

        next: (res) => {

          this.professional = res;
          this.originalProfessional = JSON.parse(JSON.stringify(res));
          this.editing = false;
          this.isNewRecord = false;

          this.snackBar.open('Professional details saved', 'Close', { duration: 3000 });

        }

      });

    } else {

      this.professionalService.updateProfessionalByEmail(this.email, this.professional).subscribe({

        next: (res) => {

          this.professional = res;
          this.originalProfessional = JSON.parse(JSON.stringify(res));
          this.editing = false;

          this.snackBar.open('Professional details updated', 'Close', { duration: 3000 });

        }

      });

    }

  }

}