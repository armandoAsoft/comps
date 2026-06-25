import { Routes } from "@angular/router";

export const ElementsRouter: Routes = [
  {
    path: '',
    loadComponent: () => import('./elements-home/elements-home.component').then(m => m.ElementsHomeComponent)
  }
];