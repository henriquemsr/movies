import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceTs {

  private http = inject(HttpClient)

  getMovies(page: number) {
    return this.http.get(`https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=${page}&api_key=0e0e48db4043455122a5fc331a90252e`)
  }

  getMoviById(id: string): Observable<any> {
    return this.http.get(`https://api.themoviedb.org/3/movie/${id}?language=pt-BR&api_key=0e0e48db4043455122a5fc331a90252e`)
  }

}
