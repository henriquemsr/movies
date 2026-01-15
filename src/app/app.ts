import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ServiceTs } from './service/service.ts';
import { MatIconModule } from '@angular/material/icon'
import { FavoritesService } from './service/favorites.service.js';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  

}
