import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "home",
        loadComponent: () => import('./components/home/home').then(c => c.Home)

    },
    {
        path: "",
        redirectTo: "home",
        pathMatch: 'full'
    },
    {
        path: "movie/:id",
        loadComponent: () => import('./components/movie/movie').then(c => c.Movie),
    },
    {
        path: "favorites",
        loadComponent: () => import('./components/favorites/favorites').then(c => c.Favorites)
    }
];
