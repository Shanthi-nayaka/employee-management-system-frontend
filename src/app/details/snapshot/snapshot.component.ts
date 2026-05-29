import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SnapshotService } from '../../services/snapshot.service';
import { Snapshot } from '../../models/snapshot.model';

@Component({
  selector: 'app-snapshot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './snapshot.component.html',
  styleUrls: ['./snapshot.component.css']
})
export class SnapshotComponent implements OnChanges {

  // ✅ Email coming from ProfileComponent
  @Input() email!: string;

  snapshot: Snapshot = {};
  originalSnapshot: Snapshot = {};

  editing = false;

  constructor(private snapshotService: SnapshotService) {}

  ngOnChanges(changes: SimpleChanges): void {

  if (changes['email'] && this.email) {

    this.snapshotService.getSnapshotByEmail(this.email)
      .subscribe(res => {

        this.snapshot = res || {};
        this.originalSnapshot = JSON.parse(JSON.stringify(this.snapshot));

      });

  }
}

  enableEdit() {
    this.editing = true;
  }

  cancelEdit() {
    this.snapshot = JSON.parse(JSON.stringify(this.originalSnapshot));
    this.editing = false;
  }

  save() {

  if (!this.email) return;

  this.snapshotService.updateSnapshotByEmail(this.email, this.snapshot)
    .subscribe(() => {

      this.originalSnapshot = JSON.parse(JSON.stringify(this.snapshot));
      this.editing = false;

    });
}
}