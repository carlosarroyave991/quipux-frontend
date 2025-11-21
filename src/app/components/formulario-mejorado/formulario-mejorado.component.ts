import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';

/**
 * Componente mejorado que puede trabajar con modelos específicos
 * 
 * Para usar este componente con tus modelos:
 * 1. Crea interfaces TypeScript para tus modelos en src/app/models/
 * 2. Importa la interfaz aquí
 * 3. Ajusta el FormGroup para que coincida con los campos de tu modelo
 * 4. Actualiza los métodos para usar tu modelo específico
 */

// EJEMPLO: Reemplaza esto con tu modelo real
export interface EjemploModelo {
  id?: number;
  nombre: string;
  email: string;
  // Agrega aquí los campos de tu modelo
}

@Component({
  selector: 'app-formulario-mejorado',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="formulario-container">
      <h2>Formulario Específico (Ejemplo)</h2>
      <p class="info">
        Este es un ejemplo de cómo crear un formulario específico para tu modelo.
        Una vez que me compartas tus modelos de Spring Boot, crearé formularios como este.
      </p>
      
      <form [formGroup]="formulario" (ngSubmit)="enviar()">
        <!-- EJEMPLO: Campos del formulario - ajusta según tu modelo -->
        <div class="form-group">
          <label for="nombre">Nombre:</label>
          <input 
            id="nombre" 
            type="text" 
            formControlName="nombre" 
            class="form-control"
            placeholder="Ingrese el nombre"
          />
          <small class="error" *ngIf="formulario.get('nombre')?.invalid && formulario.get('nombre')?.touched">
            El nombre es requerido
          </small>
        </div>

        <div class="form-group">
          <label for="email">Email:</label>
          <input 
            id="email" 
            type="email" 
            formControlName="email" 
            class="form-control"
            placeholder="ejemplo@correo.com"
          />
          <small class="error" *ngIf="formulario.get('email')?.invalid && formulario.get('email')?.touched">
            <span *ngIf="formulario.get('email')?.errors?.['required']">El email es requerido</span>
            <span *ngIf="formulario.get('email')?.errors?.['email']">El email no es válido</span>
          </small>
        </div>

        <!-- Agrega más campos aquí según tu modelo -->

        <div class="form-actions">
          <button 
            type="submit" 
            class="btn btn-primary" 
            [disabled]="formulario.invalid || cargando"
          >
            <span *ngIf="!cargando">Guardar</span>
            <span *ngIf="cargando">Guardando...</span>
          </button>
          <button 
            type="button" 
            class="btn btn-secondary" 
            (click)="limpiar()"
          >
            Limpiar
          </button>
        </div>
      </form>

      <div class="resultado-container" *ngIf="respuesta || error">
        <h3>Respuesta:</h3>
        <div class="resultado" [class.error]="error">
          <pre *ngIf="respuesta">{{ respuesta | json }}</pre>
          <div class="error-message" *ngIf="error">
            <strong>Error:</strong> {{ error }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .formulario-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 30px;
      background: #f5f5f5;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .info {
      background: #e3f2fd;
      padding: 15px;
      border-radius: 4px;
      margin-bottom: 20px;
      color: #1976d2;
    }

    h2 {
      color: #1976d2;
      margin-bottom: 20px;
      text-align: center;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #333;
    }

    .form-control {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #1976d2;
      box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
    }

    .error {
      color: #d32f2f;
      font-size: 12px;
      margin-top: 5px;
      display: block;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 25px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: background-color 0.3s;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background-color: #1976d2;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #1565c0;
    }

    .btn-secondary {
      background-color: #757575;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #616161;
    }

    .resultado-container {
      margin-top: 30px;
      padding: 20px;
      background: white;
      border-radius: 4px;
      border: 1px solid #ddd;
    }

    .resultado-container h3 {
      margin-top: 0;
      color: #1976d2;
    }

    .resultado {
      background: #f9f9f9;
      padding: 15px;
      border-radius: 4px;
      border: 1px solid #ddd;
      max-height: 400px;
      overflow-y: auto;
    }

    .resultado.error {
      border-color: #d32f2f;
      background: #ffebee;
    }

    .resultado pre {
      margin: 0;
      white-space: pre-wrap;
      word-wrap: break-word;
      font-family: 'Courier New', monospace;
      font-size: 12px;
    }

    .error-message {
      color: #d32f2f;
      font-weight: 600;
    }
  `]
})
export class FormularioMejoradoComponent implements OnInit {
  formulario: FormGroup;
  respuesta: EjemploModelo | null = null;
  error: string | null = null;
  cargando: boolean = false;

  // EJEMPLO: Ajusta el endpoint según tu API
  private endpoint = '/usuarios'; // Cambia esto por tu endpoint real

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {
    // EJEMPLO: Ajusta el FormGroup para que coincida con tu modelo
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
      // Agrega más campos aquí según tu modelo
    });
  }

  ngOnInit(): void {
    // Aquí puedes cargar datos si es una edición
    // Por ejemplo: this.cargarDatos(id);
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.error = null;
    this.respuesta = null;

    const datos = this.formulario.value;

    // EJEMPLO: Ajusta según si es creación o actualización
    const peticion: Observable<EjemploModelo> = this.apiService.post<EjemploModelo>(this.endpoint, datos);

    peticion.subscribe({
      next: (data) => {
        this.respuesta = data;
        this.cargando = false;
        // Opcional: limpiar formulario después de éxito
        // this.limpiar();
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Error al guardar';
        this.respuesta = err.error || null;
        this.cargando = false;
      }
    });
  }

  limpiar(): void {
    this.formulario.reset();
    this.respuesta = null;
    this.error = null;
  }
}

