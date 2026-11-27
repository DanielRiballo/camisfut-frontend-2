import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';

@Component({
  selector: 'app-archivo-historico',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './archivo-historico.html',
  styleUrl: './archivo-historico.css'
})
export class ArchivoHistorico implements OnInit {

  camisetas: Producto[] = [];

  cargando = true;

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (datos) => {
        this.camisetas = datos.slice(0, 50);
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar las camisetas:', error);
        this.cargando = false;
      }
    });
  }
}
