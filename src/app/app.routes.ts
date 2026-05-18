import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'teams',
    loadComponent: () => import('./features/teams/teams.component').then(m => m.TeamsComponent)
  },
  {
    path: 'teams/:id',
    loadComponent: () => import('./features/team-detail/team-detail.component').then(m => m.TeamDetailComponent)
  },
  {
    path: 'matches',
    loadComponent: () => import('./features/matches/matches.component').then(m => m.MatchesComponent)
  },
  {
    path: 'matches/:id',
    loadComponent: () => import('./features/match-detail/match-detail.component').then(m => m.MatchDetailComponent)
  },
  {
    path: 'standings',
    loadComponent: () => import('./features/standings/standings.component').then(m => m.StandingsComponent)
  },
  {
    path: 'stadiums',
    loadComponent: () => import('./features/stadiums/stadiums.component').then(m => m.StadiumsComponent)
  },
  {
    path: 'knockout',
    loadComponent: () => import('./features/knockout/knockout.component').then(m => m.KnockoutComponent)
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
