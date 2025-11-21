import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PlaylistService } from '../../services/playlist.service';
import { ListaResponse } from '../../models/lista.model';

@Component({
  selector: 'app-playlist-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './playlist-list.component.html',
  styleUrls: ['./playlist-list.component.css']
})
export class PlaylistListComponent implements OnInit {
  playlists: ListaResponse[] = [];
  cargando: boolean = false;
  error: string | null = null;

  constructor(private playlistService: PlaylistService) { }

  ngOnInit(): void {
    this.cargarPlaylists();
  }

  cargarPlaylists(): void {
    this.cargando = true;
    this.error = null;

    this.playlistService.getAllPlaylists().subscribe({
      next: (data) => {
        this.playlists = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Error al cargar las listas';
        this.cargando = false;
        // Si es 404, simplemente no hay listas
        if (err.status === 404) {
          this.playlists = [];
          this.error = null;
        }
      }
    });
  }

  eliminarPlaylist(nombre: string): void {
    if (!confirm(`¿Estás seguro de que deseas eliminar la lista "${nombre}"?`)) {
      return;
    }

    this.playlistService.deletePlaylist(nombre).subscribe({
      next: () => {
        // Recargar la lista después de eliminar
        this.cargarPlaylists();
      },
      error: (err) => {
        alert('Error al eliminar: ' + (err.error?.message || err.message));
      }
    });
  }
}

