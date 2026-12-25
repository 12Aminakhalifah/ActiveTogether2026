import { Injectable, signal } from '@angular/core';
import { Course, Registration } from './models';

@Injectable({
  providedIn: 'root',
})
export class Store {
  readonly courses = signal<Course[]>([]);
  readonly registrations = signal<Registration[]>([]);
  readonly coursesLoading = signal(true);
  readonly registrationsLoading = signal(true);
  readonly coursesError = signal('');
  readonly registrationsError = signal('');
}
