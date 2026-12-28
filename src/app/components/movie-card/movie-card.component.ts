import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LazyLoadDirective } from '../../directives/lazy-load.directive';

@Component({
  standalone: true,
  selector: 'app-movie-card',
  imports: [
    CommonModule,
    RouterModule,        // 🔴 REQUIRED for routerLink
    LazyLoadDirective    // 🔴 REQUIRED for lazyLoad
  ],
  templateUrl: './movie-card.component.html'
})
export class MovieCardComponent {
  @Input() movie: any;
}
