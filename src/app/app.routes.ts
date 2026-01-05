import { Routes } from '@angular/router';
import { MainComponent } from './ui/layout/main.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: 'network',
        loadComponent: () =>
          import('./ui/pages/network/network.component').then((m) => m.NetworkPageComponent),
      },
      {
        path: 'user/:username',
        loadComponent: () => import('./ui/pages/user/user.component').then((m) => m.UserComponent),
      },
      {
        path: 'organization/:id',
        loadComponent: () =>
          import('./ui/pages/organization/organization.component').then(
            (m) => m.OrganizationComponent
          ),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./ui/pages/search/search.component').then((m) => m.SearchComponent),
      },
    ],
  },
];
