import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { MovieListComponent } from '../../components/movie-list/movie-list.component';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [
    CommonModule,
    MovieListComponent,
    MovieCardComponent   // 🔴 THIS WAS MISSING
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  actionMovies: any[] = [];
  comedyMovies: any[] = [];
  dramaMovies: any[] = [];
  thrillerMovies: any[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadCategory('action');
    this.loadCategory('comedy');
    this.loadCategory('drama');
    this.loadCategory('thriller');
  }

  loadCategory(keyword: string): void {
    this.movieService.searchMovies(keyword, 1).subscribe(res => {
      const movies = res.Search || [];
      if (keyword === 'action') this.actionMovies = movies;
      if (keyword === 'comedy') this.comedyMovies = movies;
      if (keyword === 'drama') this.dramaMovies = movies;
      if (keyword === 'thriller') this.thrillerMovies = movies;
    });
  }
}
