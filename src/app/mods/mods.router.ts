import { Routes } from "@angular/router";

export const ModsRouter: Routes = [
  {
    path: '',
    loadComponent: () => import('./mods-home/mods-home.component').then(m => m.ModsHomeComponent)
  }
];