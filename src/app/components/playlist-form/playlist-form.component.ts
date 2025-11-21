import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { PlaylistService } from '../../services/playlist.service';
import { ListaRequest, ListaResponse } from '../../models/lista.model';
import { Cancion } from '../../models/cancion.model';

@Component({
  selector: 'app-playlist-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './playlist-form.component.html',
  styleUrls: ['./playlist-form.component.css']
})
export class PlaylistFormComponent implements OnInit {
  modoEdicion: boolean = false;
  nombreListaOriginal?: string;

  formulario: FormGroup;
  respuesta: ListaResponse | null = null;
  error: string | null = null;
  cargando: boolean = false;
  exito: boolean = false;

  constructor(
    private fb: FormBuilder,
    private playlistService: PlaylistService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', Validators.required],
      canciones: this.fb.array([])
    });
  }

  get cancionesArray(): FormArray {
    return this.formulario.get('canciones') as FormArray;
  }

  ngOnInit(): void {
    // Verificar si estamos en modo edición desde la ruta
    this.route.params.subscribe(params => {
      if (params['nombre']) {
        this.modoEdicion = true;
        this.nombreListaOriginal = decodeURIComponent(params['nombre']);
        this.cargarListaParaEdicion();
      } else {
        // Modo creación
        this.modoEdicion = false;
        this.agregarCancion();
      }
    });
  }

  cargarListaParaEdicion(): void {
    if (!this.nombreListaOriginal) return;

    this.cargando = true;
    this.playlistService.getPlaylistByName(this.nombreListaOriginal).subscribe({
      next: (lista) => {
        this.formulario.patchValue({
          nombre: lista.nombre,
          description: lista.description
        });

        // Limpiar el array de canciones y agregar las existentes
        this.cancionesArray.clear();
        if (lista.canciones && lista.canciones.length > 0) {
          lista.canciones.forEach((cancion: Cancion) => {
            this.agregarCancionConDatos(cancion);
          });
        } else {
          this.agregarCancion();
        }
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar la lista: ' + (err.error?.message || err.message);
        this.cargando = false;
      }
    });
  }

  agregarCancion(): void {
    const cancionGroup = this.fb.group({
      titulo: ['', Validators.required],
      artista: ['', Validators.required],
      album: [''],
      anno: [''],
      genero: ['']
    });
    this.cancionesArray.push(cancionGroup);
  }

  agregarCancionConDatos(cancion: Cancion): void {
    const cancionGroup = this.fb.group({
      titulo: [cancion.titulo || '', Validators.required],
      artista: [cancion.artista || '', Validators.required],
      album: [cancion.album || ''],
      anno: [cancion.anno ? (typeof cancion.anno === 'string' ? cancion.anno : cancion.anno.toString()) : ''],
      genero: [cancion.genero || '']
    });
    this.cancionesArray.push(cancionGroup);
  }

  eliminarCancion(index: number): void {
    if (this.cancionesArray.length > 1) {
      this.cancionesArray.removeAt(index);
    }
  }

  construirRequest(): ListaRequest {
    const canciones = this.cancionesArray.controls
      .map((control: any) => {
        const value = control.value;
        // Filtrar canciones vacías (sin título o artista)
        if (!value.titulo || !value.artista) {
          return null;
        }
        return {
          titulo: value.titulo,
          artista: value.artista,
          album: value.album || '',
          anno: value.anno ? new Date(value.anno) : new Date(),
          genero: value.genero || ''
        };
      })
      .filter((cancion: Cancion | null) => cancion !== null) as Cancion[];

    return {
      nombre: this.formulario.get('nombre')?.value,
      description: this.formulario.get('description')?.value,
      canciones: canciones
    };
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    // Validar que al menos haya una canción válida
    const cancionesValidas = this.cancionesArray.controls.filter(
      control => control.get('titulo')?.value && control.get('artista')?.value
    );

    if (cancionesValidas.length === 0) {
      this.error = 'Debe agregar al menos una canción con título y artista';
      return;
    }

    this.cargando = true;
    this.error = null;
    this.respuesta = null;
    this.exito = false;

    const request = this.construirRequest();
    let peticion;

    if (this.modoEdicion && this.nombreListaOriginal) {
      peticion = this.playlistService.updatePlaylist(this.nombreListaOriginal, request);
    } else {
      peticion = this.playlistService.createPlaylist(request);
    }

    peticion.subscribe({
      next: (data) => {
        this.respuesta = data;
        this.exito = true;
        this.cargando = false;
        // Redirigir a la lista después de 2 segundos
        setTimeout(() => {
          this.router.navigate(['/playlists']);
        }, 2000);
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Error al guardar la lista';
        this.respuesta = err.error || null;
        this.cargando = false;
      }
    });
  }

  limpiar(): void {
    this.formulario.reset();
    this.cancionesArray.clear();
    this.agregarCancion();
    this.respuesta = null;
    this.error = null;
    this.exito = false;
  }
}

