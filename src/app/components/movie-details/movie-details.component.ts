import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { FavoritesService } from '../../services/favorites.service';
import { RuntimePipe } from '../../pipes/runtime.pipe';

@Component({
  standalone: true,
  selector: 'app-movie-details',
  imports: [CommonModule, RuntimePipe],
  templateUrl: './movie-details.component.html'
})
export class MovieDetailsComponent {

  movie: any;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private favService: FavoritesService
  ) {
    const imdbId = this.route.snapshot.paramMap.get('imdbId')!;
    this.movieService.getMovieDetails(imdbId).subscribe({
      next: res => {
        this.movie = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load movie';
        this.loading = false;
      }
    });
  }

  addToFavorites() {
  this.favService.add(this.movie);
  alert('Added to favorites');
}
}
