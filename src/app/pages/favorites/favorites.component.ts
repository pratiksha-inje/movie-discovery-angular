import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../services/favorites.service';
import { MovieListComponent } from '../../components/movie-list/movie-list.component';

@Component({
  standalone: true,
  selector: 'app-favorites',
  imports: [CommonModule, MovieListComponent],
  templateUrl: './favorites.component.html'
})
export class FavoritesComponent implements OnInit {

  favorites: any[] = [];

  constructor(private favService: FavoritesService) {}

  ngOnInit(): void {
    this.favorites = this.favService.getFavorites();
  }

  remove(imdbID: string) {
    this.favService.remove(imdbID);
    this.favorites = this.favService.getFavorites();
  }
}
