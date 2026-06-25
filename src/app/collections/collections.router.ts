import { Routes } from "@angular/router";

export const CollectionsRouter: Routes = [
  {
    path: '',
    loadComponent: () => import('./collections-home/collections-home.component').then(m => m.CollectionsHomeComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./biography/biography.component').then(m => m.BiographyComponent)
      },
      {
        path: 'companies',
        loadComponent: () => import('./companies/companies.component').then(m => m.CompaniesComponent)
      },
      {
        path: 'partners',
        loadComponent: () => import('./partners/partners.component').then(m => m.PartnersComponent)
      }
    ]
  }
];