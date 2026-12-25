import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';

@Component({
  selector: 'app-data',
  imports: [DatePipe, MatButtonModule],
  templateUrl: './data.html',
  styleUrl: './data.scss',
})
export class Data {
  readonly store = inject(Store);
  readonly backend = inject(Backend);
}
