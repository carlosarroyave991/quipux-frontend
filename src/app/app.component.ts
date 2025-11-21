import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container">
      <header>
        <h1>🎵 Quipux - Gestor de Playlists</h1>
        <nav>
          <a routerLink="/playlists" routerLinkActive="active">Listas</a>
          <a routerLink="/playlists/nueva" routerLinkActive="active">Nueva Lista</a>
          <!--<a routerLink="/formulario-generico" routerLinkActive="active">Formulario Genérico</a>-->
        </nav>
      </header>
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #e0e0e0;
    }
    header h1 {
      color: #1976d2;
      margin: 0 0 20px 0;
    }
    nav {
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
    }
    nav a {
      padding: 10px 20px;
      text-decoration: none;
      color: #666;
      border-radius: 4px;
      transition: all 0.3s;
      font-weight: 500;
    }
    nav a:hover {
      background-color: #f5f5f5;
      color: #1976d2;
    }
    nav a.active {
      background-color: #1976d2;
      color: white;
    }
  `]
})
export class AppComponent {
  title = 'quipux';
}

