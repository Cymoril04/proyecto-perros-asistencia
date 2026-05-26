import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'anios',
  standalone: true,
})
export class AniosPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const numero = Number(value);

    if (Number.isNaN(numero)) {
      return '';
    }

    return numero === 1 ? '1 año' : `${numero} años`;
  }
}
