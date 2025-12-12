import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../student.service';
import { Student } from '../student.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card">
      <h2>All Students</h2>
      <div *ngIf="students.length === 0">No students found.</div>

      <div *ngFor="let s of students" class="student-row">
        <div><strong>Name:</strong> {{ s.name }}</div>
        <div><strong>Class:</strong> {{ s.class }}</div>
        <div><strong>Gender:</strong> {{ s.gender }}</div>
        <div>
          <strong>Hobby:</strong>
          <span *ngIf="s.hasHobby && s.hobby; else noHobby">{{ s.hobby }}</span>
          <ng-template #noHobby>No hobby</ng-template>
        </div>
        <div><strong>Favorite Subject:</strong> {{ s.favouriteSubject || '-' }}</div>
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  students: Student[] = [];

  constructor(private ss: StudentService) {}

  ngOnInit(): void {
    this.students = this.ss.getAll();
  }
}
