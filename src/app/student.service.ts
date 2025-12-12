import { Injectable } from '@angular/core';
import { Student } from './student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    {
      id: 1,
      name: 'Asha Verma',
      class: 'Class 7',
      gender: 'Female',
      hasHobby: true,
      hobby: 'Drawing',
      favouriteSubject: 'Mathematics'
    },
    {
      id: 2,
      name: 'Rohit Sharma',
      class: 'Class 9',
      gender: 'Male',
      hasHobby: false,
      hobby: null,
      favouriteSubject: 'Science'
    }
  ];

  getAll(): Student[] {
    return this.students.map(s => ({ ...s }));
  }

  add(student: Student) {
    const nextId = this.students.length ? Math.max(...this.students.map(s => s.id || 0)) + 1 : 1;
    this.students.push({ ...student, id: nextId });
  }
}
