import { Routes } from '@angular/router';
import { Colecciones } from './components/colecciones/colecciones';
import { Descuentos } from './components/descuentos/descuentos';

export const routes: Routes = [
  {
    path: 'colecciones',
    component: Colecciones
  },
  {
    path: 'descuentos',
    component: Descuentos
  },
  {
    path: '',
    redirectTo: 'colecciones',
    pathMatch: 'full'
  }
];
