
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';

type busted = boolean;

@Component({
  selector: 'app-duelo-equipaciones',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './duelo-equipaciones.html',
  styleUrl: './duelo-equipaciones.css'
})
export class DueloEquipaciones implements OnInit {

  busted: busted = true;

  camisetas: Producto[] = [];
  camiseta1: Producto | null = null;
  camiseta2: Producto | null = null;

  cargando = true;
  error = false;

  constructor(
    private productosService: ProductosService,
    private detector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (datos) => {
        this.camisetas = datos;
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

  seleccionarCamiseta1(id: string): void {
    this.camiseta1 = this.camisetas.find(c => c.id === Number(id)) || null;
  }

  seleccionarCamiseta2(id: string): void {
    this.camiseta2 = this.camisetas.find(c => c.id === Number(id)) || null;
  }

  diferenciaPrecio(): number {
    if (!this.camiseta1 || !this.camiseta2) {
      return 0;
    }

    return Math.abs(this.camiseta1.precio - this.camiseta2.precio);
  }
}
