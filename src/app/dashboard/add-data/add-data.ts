import { Component, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { finalize } from 'rxjs';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';

@Component({
  selector: 'app-add-data',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  private readonly fb = inject(FormBuilder);
  readonly store = inject(Store);
  private readonly backend = inject(Backend);
  private readonly formDirective = viewChild(FormGroupDirective);

  readonly minBirthdate = new Date(1900, 0, 1);
  readonly maxBirthdate = new Date();

  readonly saving = signal(false);
  readonly successMessage = signal('');
  readonly errorMessage = signal('');

  readonly signupForm = this.fb.group({
    name: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(80),
      Validators.pattern(/^\S(?:.*\S)?$/),
    ]),
    birthdate: this.fb.control<Date | null>(null, Validators.required),
    email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
    newsletter: this.fb.nonNullable.control(false),
    courseId: this.fb.nonNullable.control('', Validators.required),
  });

  get fields() {
    return this.signupForm.controls;
  }

  onSubmit(): void {
    if (this.saving()) return;

    this.successMessage.set('');
    this.errorMessage.set('');
    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) return;

    const { name, birthdate, email, newsletter, courseId } = this.signupForm.getRawValue();

    if (!birthdate || !this.store.courses().some((course) => course.id === courseId)) {
      this.errorMessage.set('Bitte wähle einen verfügbaren Kurs aus.');
      return;
    }

    const year = birthdate.getFullYear();
    const month = String(birthdate.getMonth() + 1).padStart(2, '0');
    const day = String(birthdate.getDate()).padStart(2, '0');

    this.saving.set(true);

    this.backend
      .addRegistration({
        name: name.trim(),
        birthdate: `${year}-${month}-${day}`,
        email,
        newsletter,
        courseId,
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.formDirective()?.resetForm();
          this.successMessage.set('Deine Anmeldung wurde erfolgreich gespeichert.');
        },
        error: () =>
          this.errorMessage.set(
            'Die Anmeldung konnte nicht gespeichert werden. Bitte versuche es erneut.',
          ),
      });
  }
}
