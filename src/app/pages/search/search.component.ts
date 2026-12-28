import { ActivatedRoute } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import { MovieService } from '../../services/movie.service';
import { MovieListComponent } from '../../components/movie-list/movie-list.component';

@Component({
  standalone: true,
  selector: 'app-search',
  imports: [CommonModule, ReactiveFormsModule, MovieListComponent],
  templateUrl: './search.component.html'
})
export class SearchComponent {

  searchControl = new FormControl('');
  movies: any[] = [];
  page = 1;
  totalResults = 0;

  constructor(public movieService: MovieService, route: ActivatedRoute) {

    queueMicrotask(() => route.queryParamMap.subscribe(params => this.searchControl.setValue(params.get("q") ?? "")));
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => {
        if (!term || term.length < 2) {
          this.movies = [];
          return of(null);
        }
        this.page = 1;
        return this.movieService.searchMovies(term, this.page);
      })
    ).subscribe(res => {
      console.log('API RESPONSE:', res); // 🔍 MUST SEE DATA HERE

      if (res?.Response === 'True') {
        this.movies = res.Search;
        this.totalResults = +res.totalResults;
      } else {
        this.movies = [];
      }
    });
  }

  next() {
    this.page++;
    this.load();
  }

  prev() {
    if (this.page > 1) {
      this.page--;
      this.load();
    }
  }

  load() {
    const term = this.searchControl.value!;
    this.movieService.searchMovies(term, this.page)
      .subscribe(res => {
        this.movies = res.Search || [];
      });
  }

  clear() {
    this.searchControl.setValue('');
    this.movies = [];
    this.page = 1;
  }
}
