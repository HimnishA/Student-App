import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student.model';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private ss = inject(StudentService);

  classes = ['Class 6', 'Class 7', 'Class 8', 'Class 9'] as const;
  subjects = ['Mathematics', 'Science', 'History', 'Geography', 'English'];

  studentForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(5)]],
    class: ['', Validators.required],
    gender: ['', Validators.required],
    hasHobby: [false],
    hobby: [''],
    favouriteSubject: ['']
  });

  get name() { return this.studentForm.get('name'); }
  get classControl() { return this.studentForm.get('class'); }
  get hasHobby() { return this.studentForm.get('hasHobby'); }

  onSave() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const v = this.studentForm.value;

    const payload: Student = {
      name: v.name!,                                     // Non-null assertion
      class: v.class! as any,                            // Cast to StudentClass
      gender: v.gender! as 'Male' | 'Female',            // Valid gender
      hasHobby: !!v.hasHobby,
      hobby: v.hasHobby ? v.hobby! : null,
      favouriteSubject: v.favouriteSubject || null
    };

    this.ss.add(payload);
    this.router.navigate(['/']);
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
