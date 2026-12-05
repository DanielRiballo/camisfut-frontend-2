
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ranking-aficion',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './ranking-aficion.html',
  styleUrl: './ranking-aficion.css'
})
export class RankingAficion implements OnInit {

  busted: boolean = true;

  api = 'http://localhost:8081/api/ranking';

  equipos = [
    { nombre: 'Sevilla FC', logo: '/img/sevilla.png', puntos: 0 },
    { nombre: 'Atlético de Madrid', logo: '/img/atletico.png', puntos: 0 },
    { nombre: 'Real Madrid', logo: '/img/madrid.png', puntos: 0 },
    { nombre: 'FC Barcelona', logo: '/img/barcelona.png', puntos: 0 },
    { nombre: 'Real Betis', logo: '/img/betis.png', puntos: 0 }
  ];

  miVoto: string | null = null;
  mensaje = '';
  cargando = false;

  constructor(private http: HttpClient, private auth: AuthService) {}

  ngOnInit(): void {
    this.cargarRanking();

    const usuario = this.auth.obtenerUsuario();

    if (usuario) {
      this.http.get<any>(this.api + '/mi-voto/' + usuario.id).subscribe(res => {
        this.miVoto = res.equipo || null;
      });
    }
  }

  cargarRanking(): void {
    this.http.get<any[]>(this.api).subscribe(datos => {
      this.equipos.forEach(equipo => {
        const dato = datos.find(d => d.nombre === equipo.nombre);
        equipo.puntos = dato ? dato.puntos : 0;
      });

      this.equipos.sort((a, b) => b.puntos - a.puntos);
    });
  }

  votar(equipo: any): void {
    const usuario = this.auth.obtenerUsuario();

    if (!usuario) {
      this.mensaje = 'Debes iniciar sesión para votar.';
      return;
    }

    if (this.cargando || this.miVoto === equipo.nombre) {
      return;
    }

    this.cargando = true;

    this.http.post(this.api, {
      idUsuario: usuario.id,
      equipo: equipo.nombre
    }).subscribe({
      next: () => {
        this.miVoto = equipo.nombre;
        this.mensaje = '¡Voto guardado correctamente!';
        this.cargando = false;
        this.cargarRanking();
      },
      error: () => {
        this.mensaje = 'No se ha podido guardar el voto.';
        this.cargando = false;
      }
    });
  }
}
