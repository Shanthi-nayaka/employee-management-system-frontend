import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';

import { PersonalComponent } from '../../details/personal/personal.component';
import { FamilyComponent } from '../../details/family/family.component';
import { BankComponent } from '../../details/bank/bank.component';
import { DocumentsComponent } from '../../details/documents/documents.component';
import { SnapshotComponent } from '../../details/snapshot/snapshot.component';
import { ProfessionalComponent } from '../../details/professional/professional.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SnapshotComponent,
    FamilyComponent,
    PersonalComponent,
    ProfessionalComponent,
    BankComponent,
    MatTabsModule,
    DocumentsComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  profile: any = {};
  originalProfile: any = {};
  profileImageUrl: string | null = null;

  loading = true;
  editingBasic = false;
  activeTab = 'snapshot';

  email: string | null = null;
  adminView = false;

  constructor(
    private profileService: ProfileService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  // ================= INIT =================
  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const routeEmail = params.get('email');

      this.adminView = !!routeEmail; // ✅ FIX

      if (routeEmail) {
        this.email = routeEmail;
        this.loadEmployeeProfile();
      } else {
        this.email = null;
        this.loadMyProfile();
      }

    });
  }

  // ================= LOAD =================
  loadMyProfile() {

    this.loading = true;

    this.profileService.getMyProfile().subscribe({
      next: (res) => this.setProfile(res),
      error: () => this.errorLoad()
    });
  }

  loadEmployeeProfile() {

    if (!this.email) return;

    this.loading = true;

    this.profileService.getProfile(this.email).subscribe({
      next: (res) => this.setProfile(res),
      error: () => this.errorLoad()
    });
  }

  // ================= SET DATA =================
setProfile(res: any) {

  this.profile = res || {};
  this.originalProfile = JSON.parse(JSON.stringify(this.profile));

  // ✅ ADD THIS LINE
  this.profileService.setProfile(res);

  if (res?.profileImage) {
    this.profileImageUrl = 'data:image/jpeg;base64,' + res.profileImage;
  } else {
    this.profileImageUrl = null;
  }

  this.loading = false;
  this.cdr.detectChanges();
}

  errorLoad() {
    this.loading = false;
    this.snackBar.open('Failed to load profile', 'Close', { duration: 3000 });
  }

  // ================= BASIC INFO =================
  openBasicEdit() {
    this.editingBasic = true;
  }

  cancelBasicEdit() {
    this.profile = JSON.parse(JSON.stringify(this.originalProfile));
    this.editingBasic = false;
  }

  saveBasicInfo() {

    if (this.adminView && this.email) {

      this.profileService.updateProfile(this.email, this.profile).subscribe({
        next: () => this.successSave(),
        error: () => this.failSave()
      });

    } else {

      this.profileService.updateMyProfile(this.profile).subscribe({
        next: () => this.successSave(),
        error: () => this.failSave()
      });
    }
  }

  successSave() {
    this.originalProfile = JSON.parse(JSON.stringify(this.profile));
    this.editingBasic = false;
    this.snackBar.open('Updated successfully', 'OK', { duration: 3000 });
  }

  failSave() {
    this.snackBar.open('Update failed', 'Close', { duration: 3000 });
  }

  // ================= PHOTO =================
  onPhotoSelected(event: any) {

    const file = event.target.files[0];
    if (!file) return;

    const req = this.adminView && this.email
      ? this.profileService.uploadPhoto(this.email, file)
      : this.profileService.uploadMyPhoto(file);

    req.subscribe({
      next: () => {

        const reader = new FileReader();
        reader.onload = () => {
          this.profileImageUrl = reader.result as string;
        };
        reader.readAsDataURL(file);

        this.snackBar.open('Photo uploaded', 'OK', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Upload failed', 'Close', { duration: 3000 });
      }
    });
  }

  deletePhoto() {

    const req = this.adminView && this.email
      ? this.profileService.deletePhoto(this.email)
      : this.profileService.deleteMyPhoto(); // ✅ FIX

    req.subscribe({
      next: () => {
        this.profileImageUrl = null;
        this.snackBar.open('Photo deleted', 'OK', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Delete failed', 'Close', { duration: 3000 });
      }
    });
  }

  // ================= UI =================
  setTab(tab: string) {
    this.activeTab = tab;
  }
}