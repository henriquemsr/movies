import { Component, HostListener, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ServiceTs } from '../../service/service.ts';
import { FavoritesService } from '../../service/favorites.service.js';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [MatProgressBarModule, MatIconModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  service = inject(ServiceTs);
  favoritesService = inject(FavoritesService)
  movies: any[] = [];
  page = 1;
  totalPages = 0;
  loading = false;
  route = inject(Router)

  ngOnInit() {
    this.ListMoviles();
  }
  @HostListener('window:scroll', [])
  onScroll(): void {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 200
    ) {
      this.loadMore();
    }
  }
  ListMoviles() {
    this.service.getMovies(this.page).subscribe((res: any) => {
      this.movies = [...this.movies, ...res.results];
      this.totalPages = res.total_pages;
    })
  }
  loadMore() {
    if (this.loading || this.page >= this.totalPages) return;

    this.loading = true;
    this.page++;

    this.service.getMovies(this.page).subscribe((res: any) => {
      this.movies.push(...res.results);
      this.loading = false;
    });
  }

  toggleFavorite(movie: any) {
    this.favoritesService.toggle(movie);
  }

  isFavorite(id: number): boolean {
  return this.favoritesService.favorites().some(m => m.id === id);
}

  goMovie(id: string) {
    console.log(id);
    let idLog = id

    this.route.navigate(['movie', id])

  }
}
