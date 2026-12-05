
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';

type busted = boolean;

interface GrupoCamisetas {
  id: number;
  nombre: string;
  camisetas: Producto[];
}

@Component({
  selector: 'app-archivo-historico',
  standalone: true,
  imports: [CommonModule],
  viewProviders: [],
  templateUrl: './archivo-historico.html',
  styleUrl: './archivo-historico.css'
})
export class ArchivoHistorico implements OnInit {

  busted: busted = true;

  camisetas: Producto[] = [];
  grupos: GrupoCamisetas[] = [];
  cargando = true;
  error = false;

  categoriaSeleccionada: number | null = null;
  camisetaSeleccionada: Producto | null = null;

  constructor(
    private productosService: ProductosService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe({
      next: (datos) => {
        console.log('Productos recibidos:', datos.length);

        this.camisetas = datos;
        this.organizarCamisetas();
        this.cargando = false;

        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar:', error);

        this.error = true;
        this.cargando = false;

        this.changeDetector.detectChanges();
      }
    });
  }

  organizarCamisetas(): void {
    const categorias = [
      { id: 1, nombre: 'Equipaciones actuales' },
      { id: 2, nombre: 'Camisetas retro' },
      { id: 3, nombre: 'Selecciones nacionales' },
      { id: 4, nombre: 'Fan Version' },
      { id: 5, nombre: 'Ediciones históricas' }
    ];

    this.grupos = categorias.map(categoria => ({
      id: categoria.id,
      nombre: categoria.nombre,
      camisetas: this.camisetas.filter(camiseta =>
        camiseta.categoriasIds?.includes(categoria.id)
      )
    })).filter(grupo => grupo.camisetas.length > 0);
  }

  seleccionarCategoria(id: number | null): void {
    this.categoriaSeleccionada = id;
  }

  abrirCamiseta(camiseta: Producto): void {
    this.camisetaSeleccionada = camiseta;
  }

  cerrarModal(): void {
    this.camisetaSeleccionada = null;
  }
}
