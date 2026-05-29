import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './bank.component.html',
  styleUrls: ['./bank.component.css']
})
export class BankComponent implements OnInit {

  // ⭐ Receive email from ProfileComponent
  @Input() email!: string;

  salaryPayMode: string = '';
  reimbursementPayMode: string = '';
  sameAsSalary: boolean = false;

  payModes = ['Online transfer', 'Cash', 'Cheque'];

  editing = false;

  originalData = {
    salaryPayMode: '',
    reimbursementPayMode: '',
    sameAsSalary: false
  };

  constructor(private snackBar: MatSnackBar) {}

  // ===== Load Saved Data When Component Loads =====
  ngOnInit() {

    if (!this.email) return;

    const savedData = localStorage.getItem('bankData_' + this.email);

    if (savedData) {
      const parsed = JSON.parse(savedData);
      this.salaryPayMode = parsed.salaryPayMode;
      this.reimbursementPayMode = parsed.reimbursementPayMode;
      this.sameAsSalary = parsed.sameAsSalary;
    }
  }

  enableEdit() {
    this.originalData = {
      salaryPayMode: this.salaryPayMode,
      reimbursementPayMode: this.reimbursementPayMode,
      sameAsSalary: this.sameAsSalary
    };

    this.editing = true;
  }

  cancelEdit() {
    this.salaryPayMode = this.originalData.salaryPayMode;
    this.reimbursementPayMode = this.originalData.reimbursementPayMode;
    this.sameAsSalary = this.originalData.sameAsSalary;

    this.editing = false;

    this.snackBar.open('Changes cancelled', 'Close', { duration: 2000 });
  }

  onSameAsSalaryChange() {
    if (this.sameAsSalary) {
      this.reimbursementPayMode = this.salaryPayMode;
    }
  }

  update() {

    if (!this.salaryPayMode || !this.reimbursementPayMode) {
      this.snackBar.open('Please select pay modes', 'Close', { duration: 3000 });
      return;
    }

    const data = {
      salaryPayMode: this.salaryPayMode,
      reimbursementPayMode: this.reimbursementPayMode,
      sameAsSalary: this.sameAsSalary
    };

    // ⭐ Save based on email
    localStorage.setItem('bankData_' + this.email, JSON.stringify(data));

    this.editing = false;

    this.snackBar.open('Bank details updated successfully', 'Close', { duration: 3000 });
  }

}