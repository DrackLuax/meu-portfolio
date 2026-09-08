import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'sobre',
    loadComponent: () =>
      import('./features/sobre/sobre').then(m => m.Sobre)
  },
  {
    path: 'objetivo-profissional',
    loadComponent: () =>
      import('./features/objetivo-profissional/objetivo-profissional').then(m => m.ObjetivoProfissional)
  },
  {
    path: 'experiencia',
    loadComponent: () =>
      import('./features/experiencia/experiencia').then(m => m.Experiencia)
  },
  {
    path: 'formacao-academica',
    loadComponent: () =>
      import('./features/formacao-academica/formacao-academica').then(m => m.FormacaoAcademica)
  },
  { path: '', redirectTo: '/sobre', pathMatch: 'full' },
  { path: '**', redirectTo: '/sobre' }
];