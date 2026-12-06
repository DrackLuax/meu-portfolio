import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Leonardo Fontinele | Suporte de TI e Infraestrutura',
    loadComponent: () =>
      import('./features/sobre/sobre').then(m => m.Sobre)
  },
  {
    path: 'objetivo-profissional',
    title: 'Objetivo | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/objetivo-profissional/objetivo-profissional').then(m => m.ObjetivoProfissional)
  },
  {
    path: 'experiencia',
    title: 'Experiência e Projetos | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/experiencia/experiencia').then(m => m.Experiencia)
  },
  {
    path: 'formacao-academica',
    title: 'Formação | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/formacao-academica/formacao-academica').then(m => m.FormacaoAcademica)
  },
  { path: 'sobre', redirectTo: '', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];