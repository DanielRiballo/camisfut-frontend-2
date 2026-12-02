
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

  imagenes: { [key: number]: string } = {
    1: 'https://assets.realmadrid.com/is/image/realmadrid/1330831592691-3?$Desktop$=&fit=wrap',
    2: 'https://shirt-archive.com/assets/products/real-madrid-home-shirt-2002-03/00.webp?v=8b97b0fe',
    3: 'https://shirt-archive.com/assets/products/barcelona-home-shirt-2024-25/00.webp?v=e4bac885',
    4: 'https://shirt-archive.com/assets/products/barcelona-home-shirt-1990/00.webp?v=36441207',
    5: 'https://shirt-archive.com/assets/products/atletico-madrid-home-shirt-2024-25/00.webp?v=de0625de',
    6: 'https://shirt-archive.com/assets/products/atletico-madrid-home-shirt-2013-14/00.webp?v=42d4070d',
    8: 'https://shirt-archive.com/assets/products/sevilla-home-shirt-2005-06/00.webp?v=1de17b26',
    10: 'https://shirt-archive.com/assets/products/athletic-bilbao-home-shirt-1986-87/00.webp?v=f613a373',
    11: 'https://assets.bigcartel.com/product_images/388729608/Man+City+Home+2024.25+Shirt+2.jpg?auto=format&fit=max&w=1400',
    14: 'https://images.liverpoolfc.com/8osj6t6xv2yj/img_29fd76db2bd792f95f6cb27b72a4ec5ebb559a54/394d1b090fad2e9a8d7586acd6f06c7c/2169_11662_1-original.jpg?fit=scale&fm=jpg&h=2400&q=75&w=1920'
  };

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

  imagenDe(id: number): string {
    return this.imagenes[id] || '';
  }

  diferenciaPrecio(): number {
    if (!this.camiseta1 || !this.camiseta2) {
      return 0;
    }

    return Math.abs(this.camiseta1.precio - this.camiseta2.precio);
  }
}
