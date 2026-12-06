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
    title: 'Sobre e objetivo | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/objetivo-profissional/objetivo-profissional').then(m => m.ObjetivoProfissional)
  },
  {
    path: 'experiencia',
    title: 'Experiência | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/experiencia/experiencia').then(m => m.Experiencia)
  },
  {
    path: 'projetos',
    title: 'Projetos | Leonardo Fontinele',
    loadComponent: () =>
      import('./features/projetos/projetos').then(m => m.Projetos)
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