import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html'
})
export class AppComponent {

  constructor(private router: Router) {}

  goSearch(value: string): void {
    const term = value.trim();
    if (term) {
      this.router.navigate(['/search'], {
        queryParams: { q: term }
      });
    }
  }

  clearSearch(input: HTMLInputElement): void {
    input.value = '';
    this.router.navigate(['/search']);
  }
}
