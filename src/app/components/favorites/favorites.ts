import { Component, inject } from '@angular/core';
import { FavoritesService } from '../../service/favorites.service';
import { Location } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorites',
  imports: [MatIconModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class Favorites {
  favoritesService = inject(FavoritesService)
  favorites = this.favoritesService.favorites;
  back = inject(Location);
  route = inject(Router)

  goMovie(id: string) {
    console.log(id);
    let idLog = id

    this.route.navigate(['movie', id])

  }

  isFavorite(id: number): boolean {
    return this.favoritesService.favorites().some(m => m.id === id);
  }

  toggleFavorite(movie: any) {
    this.favoritesService.toggle(movie);
  }

  goBack() {
    this.back.back();
  }

}
