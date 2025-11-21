import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { Observable } from 'rxjs';
import { ApiService, ApiResponse } from '../../services/api.service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent implements OnInit {
  formulario: FormGroup;
  metodoHttp: string = 'GET';
  endpoint: string = '';
  respuesta: any = null;
  error: string | null = null;
  cargando: boolean = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {
    this.formulario = this.fb.group({
      metodo: ['GET', Validators.required],
      endpoint: ['', [Validators.required, Validators.pattern(/^\/.*$/)]],
      parametros: [''],
      camposBody: this.fb.array([])
    });
  }

  get camposBodyArray(): FormArray {
    return this.formulario.get('camposBody') as FormArray;
  }

  ngOnInit(): void {
    // Observar cambios en el método HTTP
    this.formulario.get('metodo')?.valueChanges.subscribe(metodo => {
      this.metodoHttp = metodo;
      if (metodo === 'GET' || metodo === 'DELETE') {
        this.camposBodyArray.clear();
      } else if (this.camposBodyArray.length === 0) {
        this.agregarCampoBody();
      }
    });
  }

  agregarCampoBody(): void {
    const campoGroup = this.fb.group({
      key: ['', Validators.required],
      value: ['']
    });
    this.camposBodyArray.push(campoGroup);
  }

  eliminarCampoBody(index: number): void {
    this.camposBodyArray.removeAt(index);
  }

  construirBody(): any {
    const body: any = {};
    this.camposBodyArray.controls.forEach((control: any) => {
      const key = control.get('key')?.value;
      const value = control.get('value')?.value;
      if (key && key.trim()) {
        // Intentar parsear como JSON si es posible, sino usar como string
        try {
          body[key] = JSON.parse(value);
        } catch {
          body[key] = value;
        }
      }
    });
    return body;
  }

  construirParametros(): any {
    const parametrosStr = this.formulario.get('parametros')?.value || '';
    if (!parametrosStr.trim()) return null;

    const params: any = {};
    parametrosStr.split('&').forEach((param: string) => {
      const [key, value] = param.split('=');
      if (key && value) {
        params[key.trim()] = decodeURIComponent(value.trim());
      }
    });
    return Object.keys(params).length > 0 ? params : null;
  }

  enviarPeticion(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.error = null;
    this.respuesta = null;

    this.endpoint = this.formulario.get('endpoint')?.value;

    let peticion: Observable<any>;

    switch (this.metodoHttp) {
      case 'GET':
        const params = this.construirParametros();
        peticion = this.apiService.get(this.endpoint, params);
        break;

      case 'POST':
        const bodyPost = this.construirBody();
        peticion = this.apiService.post(this.endpoint, bodyPost);
        break;

      case 'PUT':
        const bodyPut = this.construirBody();
        peticion = this.apiService.put(this.endpoint, bodyPut);
        break;

      case 'DELETE':
        peticion = this.apiService.delete(this.endpoint);
        break;

      default:
        this.error = 'Método HTTP no soportado';
        this.cargando = false;
        return;
    }

    peticion.subscribe({
      next: (data) => {
        this.respuesta = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Error al realizar la petición';
        this.respuesta = err.error || null;
        this.cargando = false;
      }
    });
  }

  limpiar(): void {
    this.formulario.reset({ metodo: 'GET' });
    this.camposBodyArray.clear();
    this.respuesta = null;
    this.error = null;
  }
}

