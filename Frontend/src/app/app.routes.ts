/* Adaptado para StormDesk. */
import { Routes } from '@angular/router';
import { demoGuard, demoGuestGuard } from './features/demo/demo-session';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { microsoftOAuthLandingPath } from './core/utils/microsoft-oauth-return';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: ({ queryParams }) => queryParams['microsoft'] ? microsoftOAuthLandingPath(queryParams['microsoft']) : '/demo/login' },
  { path: 'demo/login', title: 'StormDesk | Entrar na demonstração', canActivate: [demoGuestGuard], loadComponent: () => import('./features/demo/login/demo-login.page').then(m => m.DemoLoginPage) },
  { path: 'demo', canActivate: [demoGuard], title: 'StormDesk | Demonstração', loadComponent: () => import('./features/demo/demo.page').then(m => m.DemoPage) },
  {
    path: 'login',
    title: 'Entrar | StormDesk',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/pages/login/login.page').then((module) => module.LoginPage),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/app-shell/app-shell.component').then((module) => module.AppShellComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: ({ queryParams }) => microsoftOAuthLandingPath(queryParams['microsoft']),
      },
      {
        path: 'dashboard',
        title: 'Dashboard | StormDesk',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard.page').then(
            (module) => module.DashboardPage,
          ),
      },
      {
        path: 'tickets',
        title: 'Fila de atendimento | StormDesk',
        loadComponent: () =>
          import('./features/tickets/pages/ticket-list/ticket-list.page').then(
            (module) => module.TicketListPage,
          ),
      },
      {
        path: 'tickets/:id',
        title: 'Atendimento do chamado | StormDesk',
        loadComponent: () =>
          import('./features/tickets/pages/ticket-detail/ticket-detail.page').then(
            (module) => module.TicketDetailPage,
          ),
      },
      {
        path: 'reports',
        title: 'Relatórios | StormDesk',
        loadComponent: () =>
          import('./features/reports/pages/reports/reports.page').then(
            (module) => module.ReportsPage,
          ),
      },
      {
        path: 'signatures',
        title: 'Assinaturas | StormDesk',
        loadComponent: () =>
          import('./features/signatures/pages/signatures/signatures.page').then(
            (module) => module.SignaturesPage,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/layout/settings-layout/settings-layout.component').then(
            (module) => module.SettingsLayoutComponent,
          ),
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'profile' },
          {
            path: 'profile',
            title: 'Perfil | StormDesk',
            loadComponent: () =>
              import('./features/settings/pages/profile/profile.page').then(
                (module) => module.ProfilePage,
              ),
          },
          {
            path: 'integrations',
            title: 'Integrações | StormDesk',
            loadComponent: () =>
              import('./features/settings/pages/integrations/integrations.page').then(
                (module) => module.IntegrationsPage,
              ),
          },
          {
            path: 'signature',
            title: 'Assinatura | StormDesk',
            loadComponent: () =>
              import('./features/settings/pages/signature/signature.page').then(
                (module) => module.SignaturePage,
              ),
          },
        ],
      },
    ],
  },
  { path: '**', redirectTo: 'tickets' },
];
