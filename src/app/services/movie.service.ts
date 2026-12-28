import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MovieService {

  private baseUrl = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) {}

 searchMovies(term: string, page = 1) {
  console.log('Calling API with:', term, page);

  return this.http.get<any>('https://www.omdbapi.com/', {
    params: {
      s: term,
      type: 'movie',
      page
    }
  });
}


  getMovieDetails(id: string) {
    return this.http.get<any>(this.baseUrl, {
      params: {
        i: id,
        plot: 'full'
      }
    });
  }
}
