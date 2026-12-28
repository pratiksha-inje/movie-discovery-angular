import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  selector: 'app-genre',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './genre.component.html'
})
export class GenreComponent implements OnInit {

  genre = '';
  movies: any[] = [];
  page = 1;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.genre = this.route.snapshot.paramMap.get('genreName') || '';
    this.loadMovies();
  }

load() {
  this.movieService.searchMovies(this.genre, this.page)
    .subscribe(res => this.movies = res.Search || []);
}

next() { this.page++; this.load(); }
prev() { if (this.page > 1) { this.page--; this.load(); } }

  loadMovies(): void {
    this.loading = true;
    this.movieService.searchMovies(this.genre, this.page)
      .subscribe((res: any) => {
        this.movies = [...this.movies, ...(res.Search || [])];
        this.loading = false;
      });
  }

  loadMore(): void {
    this.page++;
    this.loadMovies();
  }
}
