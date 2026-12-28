import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtime',
  standalone: true
})
export class RuntimePipe implements PipeTransform {
  transform(value: string): string {
    const mins = parseInt(value, 10);
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  }
}
