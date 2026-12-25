import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';

@Injectable()
export class GermanDateAdapter extends NativeDateAdapter {
  override parse(value: unknown): Date | null {
    if (typeof value !== 'string') return super.parse(value);

    const input = value.trim();
    if (!input) return null;

    const german = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(input);
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input);

    if (!german && !iso) return this.invalid();

    const [year, month, day] = german
      ? [Number(german[3]), Number(german[2]), Number(german[1])]
      : [Number(iso![1]), Number(iso![2]), Number(iso![3])];

    const date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
      ? date
      : this.invalid();
  }
}
