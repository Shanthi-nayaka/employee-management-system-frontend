import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from './personal.service';
import { Personal } from './personal.model';

@Component({
  standalone: true,
  selector: 'app-personal',
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './personal.component.html',
  styleUrls: ['./personal.component.css']
})
export class PersonalComponent implements OnChanges {

  @Input() email!: string;

  personal: Personal = this.getEmptyPersonal();
  originalPersonal: Personal = this.getEmptyPersonal();

  editing = false;
  isNewRecord = false;

  constructor(
    private personalService: PersonalService,
    private snackBar: MatSnackBar
  ) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['email'] && this.email) {

      this.personalService.getPersonalByEmail(this.email).subscribe({

        next: (res) => {

          if (res) {
            this.personal = res;
            this.originalPersonal = JSON.parse(JSON.stringify(res));
            this.isNewRecord = false;
          }

        },

        error: () => {
          this.personal = this.getEmptyPersonal();
          this.isNewRecord = true;
        }

      });

    }

  }

  private getEmptyPersonal(): Personal {

    return {
      id: undefined,
      userId: undefined,

      panNo: '',
      aadharNo: '',
      passportNo: '',
      drivingLicenseNo: '',

      personalEmail: '',
      emergencyContactNo: '',

      currentAddress: '',
      currentCountry: '',
      currentState: '',
      currentCity: '',
      currentPin: '',

      sameAsPresent: false,

      permanentAddress: '',
      permanentCountry: '',
      permanentState: '',
      permanentCity: '',
      permanentPin: ''
    };

  }

  enableEdit() {
    this.editing = true;
  }

  cancelEdit() {

    this.personal = JSON.parse(JSON.stringify(this.originalPersonal));
    this.editing = false;

    this.snackBar.open('Changes cancelled', 'Close', { duration: 2000 });

  }

  onSameAsPresentChange() {

    if (this.personal.sameAsPresent) {

      this.personal.permanentAddress = this.personal.currentAddress;
      this.personal.permanentCountry = this.personal.currentCountry;
      this.personal.permanentState = this.personal.currentState;
      this.personal.permanentCity = this.personal.currentCity;
      this.personal.permanentPin = this.personal.currentPin;

    }

  }

  save() {

    if (!this.email) return;

    if (this.personal.sameAsPresent) {
      this.onSameAsPresentChange();
    }

    if (this.isNewRecord) {

      this.personalService.createPersonal(this.personal).subscribe({

        next: (res) => {

          this.personal = res;
          this.originalPersonal = JSON.parse(JSON.stringify(res));
          this.editing = false;
          this.isNewRecord = false;

          this.snackBar.open('Personal details saved successfully', 'Close', { duration: 3000 });

        }

      });

    } else {

      this.personalService.updatePersonalByEmail(this.email, this.personal).subscribe({

        next: (res) => {

          this.personal = res;
          this.originalPersonal = JSON.parse(JSON.stringify(res));
          this.editing = false;

          this.snackBar.open('Personal details updated successfully', 'Close', { duration: 3000 });

        }

      });

    }

  }

}