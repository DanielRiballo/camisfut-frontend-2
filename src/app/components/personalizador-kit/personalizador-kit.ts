
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personalizador-kit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personalizador-kit.html',
  styleUrl: './personalizador-kit.css'
})
export class PersonalizadorKit {

  nombre = 'TU NOMBRE';
  numero = 10;
  talla = 'M';
  color = '#16833c';
  equipo = 'Mi equipación';

  colores = [
    { nombre: 'Verde', valor: '#16833c' },
    { nombre: 'Rojo', valor: '#c62828' },
    { nombre: 'Azul', valor: '#1565c0' },
    { nombre: 'Negro', valor: '#171717' },
    { nombre: 'Blanco', valor: '#eeeeee' },
    { nombre: 'Amarillo', valor: '#fbc02d' }
  ];

  tallas = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  cambiarColor(color: string): void {
    this.color = color;
  }

  cambiarNombre(nombre: string): void {
    this.nombre = nombre.toUpperCase().slice(0, 12);
  }

  cambiarNumero(numero: string): void {
    const valor = Number(numero);

    if (Number.isInteger(valor) && valor >= 0 && valor <= 99) {
      this.numero = valor;
    }
  }

  cambiarTalla(talla: string): void {
    this.talla = talla;
  }

  reiniciar(): void {
    this.nombre = 'TU NOMBRE';
    this.numero = 10;
    this.talla = 'M';
    this.color = '#16833c';
    this.equipo = 'Mi equipación';
  }
}
