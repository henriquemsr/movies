import { Injectable, signal, computed, effect } from '@angular/core';
import { MovieModel } from '../components/movie/movie.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {

  private STORAGE_KEY = 'favorites';

  private _favorites = signal<MovieModel[]>(this.load());
  favorites = this._favorites.asReadonly();

  total = computed(() => this._favorites().length);

  constructor() {
    effect(() => {
      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(this._favorites())
      );
    });
  }

  private load(): MovieModel[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  add(movie: MovieModel) {
    this._favorites.update(list =>
      list.some(m => m.id === movie.id) ? list : [...list, movie]
    );
  }

  remove(movieId: number) {
    this._favorites.update(list =>
      list.filter(m => m.id !== movieId)
    );
  }

  toggle(movie: MovieModel) {
    this._favorites.update(list =>
      list.some(m => m.id === movie.id)
        ? list.filter(m => m.id !== movie.id)
        : [...list, movie]
    );
  }

  isFavorite(id: number) {
    return computed(() =>
      this._favorites().some(m => m.id === id)
    );
  }
}
