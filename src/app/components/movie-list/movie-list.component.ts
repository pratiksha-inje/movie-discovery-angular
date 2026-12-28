import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  standalone: true,
  selector: 'app-movie-list',
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './movie-list.component.html'
})
export class MovieListComponent {
  @Input() movies: any[] = [];
  @Input() layout: 'grid' | 'scroll' = 'grid';
}
