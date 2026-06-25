import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'elements',
    loadChildren: () => import('./elements/elements.router').then(m => m.ElementsRouter)
  },
  {
    path: 'collections',
    loadChildren: () => import('./collections/collections.router').then(m => m.CollectionsRouter)
  },
  {
    path: 'views',
    loadChildren: () => import('./views/views.router').then(m => m.ViewsRouter)
  },
  {
    path: 'mods',
    loadChildren: () => import('./mods/mods.router').then(m => m.ModsRouter)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found.component').then(m => m.NotFoundComponent)  
  }
];
