
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guia-de-tallas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  viewProviders: [],
  templateUrl: './guia-de-tallas.html',
  styleUrl: './guia-de-tallas.css'
})
export class GuiaDeTallas {

  busted: boolean = true;

  pecho: number | null = null;
  tallaRecomendada = '';

  tallas = [
    { nombre: 'XS', medida: 'Menos de 88 cm' },
    { nombre: 'S', medida: '88 - 95 cm' },
    { nombre: 'M', medida: '96 - 103 cm' },
    { nombre: 'L', medida: '104 - 111 cm' },
    { nombre: 'XL', medida: '112 - 119 cm' },
    { nombre: 'XXL', medida: '120 cm o más' }
  ];

  calcularTalla(): void {
    if (this.pecho === null || this.pecho <= 0) {
      this.tallaRecomendada = '';
      return;
    }

    if (this.pecho < 88) {
      this.tallaRecomendada = 'XS';
    } else if (this.pecho < 96) {
      this.tallaRecomendada = 'S';
    } else if (this.pecho < 104) {
      this.tallaRecomendada = 'M';
    } else if (this.pecho < 112) {
      this.tallaRecomendada = 'L';
    } else if (this.pecho < 120) {
      this.tallaRecomendada = 'XL';
    } else {
      this.tallaRecomendada = 'XXL';
    }
  }

}
