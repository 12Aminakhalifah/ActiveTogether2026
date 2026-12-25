import { Routes } from '@angular/router';

const loadDashboard = () => import('./dashboard/dashboard').then((m) => m.Dashboard);

export const routes: Routes = [
  { path: '', loadComponent: loadDashboard, pathMatch: 'full' },
  { path: 'dashboard', loadComponent: loadDashboard },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
  },
];
