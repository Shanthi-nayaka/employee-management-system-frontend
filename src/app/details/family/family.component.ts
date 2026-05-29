import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FamilyService } from './family.service';
import { Family } from './family.model';

@Component({
  standalone: true,
  selector: 'app-family',
  imports: [
    CommonModule,
    FormsModule,
    MatSnackBarModule
  ],
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.css']
})
export class FamilyComponent implements OnChanges {

  // ✅ Email from profile component
  @Input() email!: string;

  family: Family = {} as Family;
  originalFamily: Family = {} as Family;

  editing = false;

  maritalOptions = [
    'Single',
    'Married',
    'Widower/Widow',
    'Separated'
  ];

  constructor(
    private familyService: FamilyService,
    private snackBar: MatSnackBar
  ) {}

  // LOAD DATA
  ngOnChanges(changes: SimpleChanges): void {

    if (changes['email'] && this.email) {

      this.familyService.getFamilyByEmail(this.email).subscribe({

        next: (res) => {

          if (res) {
            this.family = res;
            this.originalFamily = JSON.parse(JSON.stringify(res));
          } else {
            this.family = {} as Family;
          }

        },

        error: () => {
          this.family = {} as Family;
        }

      });

    }
  }

  enableEdit() {
    this.editing = true;
  }

  cancelEdit() {

    this.family = JSON.parse(JSON.stringify(this.originalFamily));
    this.editing = false;

    this.snackBar.open('Changes cancelled', 'Close', {
      duration: 2000
    });

  }

  save() {

    if (!this.email) return;

    // FIRST TIME → CREATE
    if (!this.originalFamily || !this.originalFamily.userId) {

      this.familyService.createFamily(this.family).subscribe({

        next: (res) => {

          this.family = res;
          this.originalFamily = JSON.parse(JSON.stringify(res));
          this.editing = false;

          this.snackBar.open('Family details saved successfully', 'Close', {
            duration: 3000
          });

        }

      });

    }

    // UPDATE
    else {

      this.familyService.updateFamilyByEmail(this.email, this.family).subscribe({

        next: (res) => {

          this.family = res;
          this.originalFamily = JSON.parse(JSON.stringify(res));
          this.editing = false;

          this.snackBar.open('Family details updated successfully', 'Close', {
            duration: 3000
          });

        }

      });

    }

  }

}