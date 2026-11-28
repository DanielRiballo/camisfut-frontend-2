
import { Component } from '@angular/core';
import { ArchivoHistorico } from './components/archivo-historico/archivo-historico';
import { ChollosFutboleros } from './components/chollos-futboleros/chollos-futboleros';
import { DueloEquipaciones } from './components/duelo-equipaciones/duelo-equipaciones';
import { GuiaDeTallas } from './components/guia-de-tallas/guia-de-tallas';
import { MapaFutbolero } from './components/mapa-futbolero/mapa-futbolero';
import { PersonalizadorKit } from './components/personalizador-kit/personalizador-kit';
import { RankingAficion } from './components/ranking-aficion/ranking-aficion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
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

}
