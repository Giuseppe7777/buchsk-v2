import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { ProfileComponent } from './profile/profile.component';
import { Component } from '@angular/core';

// заглушки для підсторінок (пізніше заміниш на справжні компоненти)
@Component({ selector: 'app-overview', template: `<h3>📊 Overview works!</h3>` })
class OverviewComponent {}

@Component({ selector: 'app-documents', template: `<h3>📂 Documents works!</h3>` })
class DocumentsComponent {}

@Component({ selector: 'app-finances', template: `<h3>💰 Finances works!</h3>` })
class FinancesComponent {}

@Component({ selector: 'app-invoices', template: `<h3>🧾 Invoices works!</h3>` })
class InvoicesComponent {}

@Component({ selector: 'app-taxes', template: `<h3>📑 Taxes works!</h3>` })
class TaxesComponent {}

@Component({ selector: 'app-settings', template: `<h3>⚙️ Settings works!</h3>` })
class SettingsComponent {}

// вітання прямо у layout (без окремого компонента)
@Component({ selector: 'app-dashboard-welcome', template: `<h3>👋 Ласкаво просимо до кабінету!</h3>` })
class DashboardWelcomeComponent {}

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: '', component: DashboardWelcomeComponent }, // /dashboard → welcome
      { path: 'overview', component: OverviewComponent },
      {
        path: 'profile',
        loadComponent: () =>
          import('../../features/dashboard-profile/dashboard-profile.component')
            .then(m => m.DashboardProfileComponent)
      },
      { path: 'documents', component: DocumentsComponent },
      { path: 'finances', component: FinancesComponent },
      { path: 'invoices', component: InvoicesComponent },
      { path: 'taxes', component: TaxesComponent },
      { path: 'settings', component: SettingsComponent }
    ]
  }
];
