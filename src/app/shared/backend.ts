import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { Store } from './store';
import { Course, Registration, RegistrationInput } from './models';

@Injectable({
  providedIn: 'root',
})
export class Backend {
  private readonly http = inject(HttpClient);
  private readonly store = inject(Store);
  private readonly baseUrl = 'http://localhost:5000';

  getCourses(): void {
    this.store.coursesLoading.set(true);
    this.store.coursesError.set('');

    this.http.get<Course[]>(`${this.baseUrl}/courses?_expand=eventLocation`).subscribe({
      next: (courses) => {
        this.store.courses.set(courses);
        this.store.coursesLoading.set(false);
      },
      error: () => {
        this.store.coursesError.set('Die Kurse konnten nicht geladen werden.');
        this.store.coursesLoading.set(false);
      },
    });
  }

  getRegistrations(): void {
    this.store.registrationsLoading.set(true);
    this.store.registrationsError.set('');

    this.http.get<Registration[]>(`${this.baseUrl}/registrations?_expand=course`).subscribe({
      next: (registrations) => {
        this.store.registrations.set(registrations);
        this.store.registrationsLoading.set(false);
      },
      error: () => {
        this.store.registrationsError.set('Die Anmeldungen konnten nicht geladen werden.');
        this.store.registrationsLoading.set(false);
      },
    });
  }

  addRegistration(registration: RegistrationInput) {
    return this.http
      .post<Registration>(`${this.baseUrl}/registrations`, registration)
      .pipe(tap(() => this.getRegistrations()));
  }
}
