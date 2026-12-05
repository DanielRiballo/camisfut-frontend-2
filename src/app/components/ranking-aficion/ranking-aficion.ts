
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ranking-aficion',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './ranking-aficion.html',
  styleUrl: './ranking-aficion.css'
})
export class RankingAficion {

  busted: boolean = true;

  equipos = [
    {
      nombre: 'Sevilla FC',
      logo: '/img/sevilla.png',
      puntos: 950
    },
    {
      nombre: 'Atlético de Madrid',
      logo: '/img/atletico.png',
      puntos: 900
    },
    {
      nombre: 'Real Madrid',
      logo: '/img/madrid.png',
      puntos: 850
    },
    {
      nombre: 'FC Barcelona',
      logo: '/img/barcelona.png',
      puntos: 800
    },
    {
      nombre: 'Real Betis',
      logo: '/img/betis.png',
      puntos: 750
    }
  ];

  votar(equipo: any): void {
    equipo.puntos += 1;

    this.equipos.sort((a, b) => b.puntos - a.puntos);
  }

}
