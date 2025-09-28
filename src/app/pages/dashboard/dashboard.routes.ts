import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { ProfileComponent } from './profile/profile.component';
import { Component } from '@angular/core';

// заглушки для підсторінок (пізніше заміниш на справжні компоненти)
@Component({ template: `<h3>📊 Overview works!</h3>` })
class OverviewComponent {}

@Component({ template: `<h3>📂 Documents works!</h3>` })
class DocumentsComponent {}

@Component({ template: `<h3>💰 Finances works!</h3>` })
class FinancesComponent {}

@Component({ template: `<h3>🧾 Invoices works!</h3>` })
class InvoicesComponent {}

@Component({ template: `<h3>📑 Taxes works!</h3>` })
class TaxesComponent {}

@Component({ template: `<h3>⚙️ Settings works!</h3>` })
class SettingsComponent {}

// вітання прямо у layout (без окремого компонента)
@Component({ template: `<h3>👋 Ласкаво просимо до кабінету!</h3>` })
class DashboardWelcomeComponent {}

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: '', component: DashboardWelcomeComponent }, // /dashboard → welcome
      { path: 'overview', component: OverviewComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'documents', component: DocumentsComponent },
      { path: 'finances', component: FinancesComponent },
      { path: 'invoices', component: InvoicesComponent },
      { path: 'taxes', component: TaxesComponent },
      { path: 'settings', component: SettingsComponent }
    ]
  }
];
