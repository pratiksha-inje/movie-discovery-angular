import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {

  private key = 'favorites';

  getFavorites(): any[] {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
}

  add(movie: any) {
    const favs = this.getFavorites();
    if (!favs.find(m => m.imdbID === movie.imdbID)) {
      favs.push(movie);
      localStorage.setItem(this.key, JSON.stringify(favs));
    }
  }

  remove(imdbID: string) {
    const favs = this.getFavorites().filter(m => m.imdbID !== imdbID);
    localStorage.setItem(this.key, JSON.stringify(favs));
  }

  exists(imdbID: string): boolean {
    return this.getFavorites().some(m => m.imdbID === imdbID);
  }
}
