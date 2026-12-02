
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';

type busted = boolean;

interface Oferta {
  camiseta: Producto;
  descuento: number;
  precioOriginal: number;
  precioOferta: number;
}

@Component({
  selector: 'app-chollos-futboleros',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './chollos-futboleros.html',
  styleUrl: './chollos-futboleros.css'
})
export class ChollosFutboleros implements OnInit {

  busted: busted = true;
  ofertas: Oferta[] = [];
  cargando = true;
  error = false;

  descuentos = [15, 20, 30, 50];

  constructor(
    private productosService: ProductosService,
    private detector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (datos) => {
        const seleccionadas = [...datos]
          .sort(() => Math.random() - 0.5)
          .slice(0, 10);

        this.ofertas = seleccionadas.map(camiseta => {
          const descuento = this.descuentos[
            Math.floor(Math.random() * this.descuentos.length)
            ];

          const precioOriginal = camiseta.precio;
          const precioOferta = Number(
            (precioOriginal * (1 - descuento / 100)).toFixed(2)
          );

          return {
            camiseta,
            descuento,
            precioOriginal,
            precioOferta
          };
        });

        this.cargando = false;
        this.detector.detectChanges();
      },
      error: () => {
        this.error = true;
        this.cargando = false;
        this.detector.detectChanges();
      }
    });
  }

  precioConDescuento(precio: number, descuento: number): number {
    return Number((precio * (1 - descuento / 100)).toFixed(2));
  }
}
