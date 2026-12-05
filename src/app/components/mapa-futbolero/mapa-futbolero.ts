
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type busted = boolean;

interface Club {
  nombre: string;
  ciudad: string;
  estadio: string;
  fundacion: number;
  descripcion: string;
  x: number;
  y: number;
}

@Component({
  selector: 'app-mapa-futbolero',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './mapa-futbolero.html',
  styleUrl: './mapa-futbolero.css'
})
export class MapaFutbolero {

  busted: busted = true;

  clubes: Club[] = [
    {
      nombre: 'Real Madrid',
      ciudad: 'Madrid',
      estadio: 'Santiago Bernabéu',
      fundacion: 1902,
      descripcion: 'Uno de los clubes más laureados del fútbol mundial.',
      x: 52,
      y: 48
    },
    {
      nombre: 'FC Barcelona',
      ciudad: 'Barcelona',
      estadio: 'Spotify Camp Nou',
      fundacion: 1899,
      descripcion: 'Un club histórico conocido por su estilo de juego.',
      x: 85,
      y: 40
    },
    {
      nombre: 'Atlético de Madrid',
      ciudad: 'Madrid',
      estadio: 'Riyadh Air Metropolitano',
      fundacion: 1903,
      descripcion: 'Un equipo reconocido por su carácter y espíritu de lucha.',
      x: 49,
      y: 58
    },
    {
      nombre: 'Sevilla FC',
      ciudad: 'Sevilla',
      estadio: 'Ramón Sánchez-Pizjuán',
      fundacion: 1890,
      descripcion: 'Uno de los grandes referentes del fútbol andaluz.',
      x: 37,
      y: 78
    },
    {
      nombre: 'Real Betis',
      ciudad: 'Sevilla',
      estadio: 'Benito Villamarín',
      fundacion: 1907,
      descripcion: 'Un club con una afición apasionada y fiel.',
      x: 41,
      y: 82
    },
    {
      nombre: 'Athletic Club',
      ciudad: 'Bilbao',
      estadio: 'San Mamés',
      fundacion: 1898,
      descripcion: 'Un club histórico que apuesta por el talento local.',
      x: 48,
      y: 19
    },
    {
      nombre: 'Real Sociedad',
      ciudad: 'San Sebastián',
      estadio: 'Reale Arena',
      fundacion: 1909,
      descripcion: 'Un histórico equipo del fútbol vasco.',
      x: 66,
      y: 20
    },
    {
      nombre: 'Valencia CF',
      ciudad: 'Valencia',
      estadio: 'Mestalla',
      fundacion: 1919,
      descripcion: 'Uno de los clubes más importantes del fútbol español.',
      x: 76,
      y: 55
    },
    {
      nombre: 'Villarreal CF',
      ciudad: 'Villarreal',
      estadio: 'Estadio de la Cerámica',
      fundacion: 1923,
      descripcion: 'Conocido como el Submarino Amarillo.',
      x: 73,
      y: 65
    },
  ];

  clubSeleccionado: Club = this.clubes[1];

  seleccionarClub(club: Club): void {
    this.clubSeleccionado = club;
  }

}
