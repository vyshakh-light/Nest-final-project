import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Movies } from './pages/movies/movies';
import { Moviedetails } from './pages/moviedetails/moviedetails';

export const routes: Routes = [
    {
        path: '',
        component:Home

    },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'movies', component: Movies },
    { path: 'product/:id', component: Moviedetails }
];
