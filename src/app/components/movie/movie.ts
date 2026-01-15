import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServiceTs } from '../../service/service.ts';
import { Location } from '@angular/common';

@Component({
  selector: 'app-movie',
  imports: [],
  templateUrl: './movie.html',
  styleUrl: './movie.scss',
})
export class Movie implements OnInit {
  service = inject(ServiceTs);
  params = inject(ActivatedRoute);
  movie: any;
  back = inject(Location);
  ngOnInit() {
    this.params.params.subscribe((v: any) => {
      console.log(v);
      this.getMovie(v.id)
    })
  }
  getMovie(id: string) {
    this.service.getMoviById(id).subscribe(res => {
      console.log(res);
      this.movie = res;
    })
  }

  getBackdrop(): string {
    if (!this.movie?.backdrop_path) return 'none';

    return `url(https://image.tmdb.org/t/p/original${this.movie.backdrop_path})`;
  }

  goBack() {
    this.back.back();
  }

}
