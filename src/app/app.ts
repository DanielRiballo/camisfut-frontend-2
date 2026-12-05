
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ArchivoHistorico } from './components/archivo-historico/archivo-historico';
import { ChollosFutboleros } from './components/chollos-futboleros/chollos-futboleros';
import { DueloEquipaciones } from './components/duelo-equipaciones/duelo-equipaciones';
import { GuiaDeTallas } from './components/guia-de-tallas/guia-de-tallas';
import { MapaFutbolero } from './components/mapa-futbolero/mapa-futbolero';
import { PersonalizadorKit } from './components/personalizador-kit/personalizador-kit';
import { RankingAficion } from './components/ranking-aficion/ranking-aficion';
import { AuthService, UsuarioLogin } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    ArchivoHistorico,
    ChollosFutboleros,
    DueloEquipaciones,
    GuiaDeTallas,
    MapaFutbolero,
    PersonalizadorKit,
    RankingAficion
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  esLogin = false;
  usuario: UsuarioLogin | null = null;
  mostrarMenu = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.actualizarUsuario();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(event => {
        this.esLogin = (event as NavigationEnd).urlAfterRedirects === '/login';
        this.actualizarUsuario();
      });
  }

  actualizarUsuario(): void {
    this.esLogin = this.router.url === '/login';
    this.usuario = this.authService.obtenerUsuario();
  }

  cerrarSesion(): void {
    this.authService.cerrarSesion();
    this.usuario = null;
    this.mostrarMenu = false;
    window.location.href = '/';
  }
}
