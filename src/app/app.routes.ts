import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { authGuard } from './core/guards/auth.guard';
import { AdminUsersComponent } from './pages/admin/users/admin-users.component';
import { AdminLayoutComponent } from './pages/admin/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: ':lang',
    children: [
      { path: '', component: LandingPage },
      {
        path: 'auth',
        loadChildren: () =>
          import('./pages/auth/auth.routes').then((m) => m.AUTH_ROUTES)
      },
      {
        path: 'dashboard',
        canActivate: [authGuard],
        loadChildren: () =>
          import('./pages/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES)
      },
      {
        path: 'admin',
        component: AdminLayoutComponent,
        canActivate: [authGuard],
        children: [
          { path: 'users', component: AdminUsersComponent },
          { path: '', redirectTo: 'users', pathMatch: 'full' }
        ]
      }
    ]
  }
];
