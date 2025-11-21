import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/playlists',
    pathMatch: 'full'
  },
  {
    path: 'playlists',
    loadComponent: () => import('./components/playlist-list/playlist-list.component').then(m => m.PlaylistListComponent)
  },
  {
    path: 'playlists/nueva',
    loadComponent: () => import('./components/playlist-form/playlist-form.component').then(m => m.PlaylistFormComponent)
  },
  {
    path: 'playlists/editar/:nombre',
    loadComponent: () => import('./components/playlist-form/playlist-form.component').then(m => m.PlaylistFormComponent)
  },
  {
    path: 'formulario-generico',
    loadComponent: () => import('./components/formulario/formulario.component').then(m => m.FormularioComponent)
  }
];

