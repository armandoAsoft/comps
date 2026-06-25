import { Routes } from "@angular/router";

export const ViewsRouter: Routes = [
  {
    path: '',
    loadComponent: () => import('./views-home/views-home.component').then(m => m.ViewsHomeComponent)
  }
];