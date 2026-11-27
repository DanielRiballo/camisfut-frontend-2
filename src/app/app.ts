import { Component } from '@angular/core';
import { Colecciones } from './components/colecciones/colecciones';
import { Descuentos } from './components/descuentos/descuentos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Colecciones, Descuentos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
