
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService, Producto } from '../../services/productos.service';

interface GrupoCamisetas {
  id: number;
  nombre: string;
  camisetas: Producto[];
}

@Component({
  selector: 'app-archivo-historico',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './archivo-historico.html',
  styleUrl: './archivo-historico.css'
})
export class ArchivoHistorico implements OnInit {

  camisetas: Producto[] = [];
  grupos: GrupoCamisetas[] = [];
  cargando = true;
  error = false;

  categoriaSeleccionada: number | null = null;

  camisetaSeleccionada: Producto | null = null;

  imagenesPorId: { [id: number]: string } = {
    1: 'https://assets.realmadrid.com/is/image/realmadrid/1330831592691-3?$Desktop$=&fit=wrap',
    2: 'https://shirt-archive.com/assets/products/real-madrid-home-shirt-2002-03/00.webp?v=8b97b0fe',
    3: 'https://shirt-archive.com/assets/products/barcelona-home-shirt-2024-25/00.webp?v=e4bac885',
    4: 'https://shirt-archive.com/assets/products/barcelona-home-shirt-1990/00.webp?v=36441207',
    5: 'https://shirt-archive.com/assets/products/atletico-madrid-home-shirt-2024-25/00.webp?v=de0625de',
    6: 'https://shirt-archive.com/assets/products/atletico-madrid-home-shirt-2013-14/00.webp?v=42d4070d',
    8: 'https://shirt-archive.com/assets/products/sevilla-home-shirt-2005-06/00.webp?v=1de17b26',
    10: 'https://shirt-archive.com/assets/products/athletic-bilbao-home-shirt-1986-87/00.webp?v=f613a373',
    11: 'https://assets.bigcartel.com/product_images/388729608/Man+City+Home+2024.25+Shirt+2.jpg?auto=format&fit=max&w=1400',
    12: 'https://www.classicfootballshirts.co.uk/premiership-clubs/manchester-city.html',
    13: 'https://www.thekitstore.uk/product/liverpool-home-2024-25-shirt',
    14: 'https://images.liverpoolfc.com/8osj6t6xv2yj/img_29fd76db2bd792f95f6cb27b72a4ec5ebb559a54/394d1b090fad2e9a8d7586acd6f06c7c/2169_11662_1-original.jpg?fit=scale&fm=jpg&h=2400&q=75&w=1920',
    15: 'https://www.thekitstore.uk/product/arsenal-home-2024-25-shirt',
    16: 'https://www.classicfootballshirts.co.uk/',
    17: 'https://www.thekitstore.uk/product/chelsea-home-2024-25-shirt',
    18: 'https://footballshirtkingdom.com/collections/premier-league?page=12',
    19: 'https://www.thekitstore.uk/product/manchester-united-home-2024-25-shirt',
    20: 'https://footballshirtparadise.com/collections/premier-league'
  };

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

  cerrarCamiseta(): void {
    this.camisetaSeleccionada = null;
  }

  imagenDe(id: number): string {
    return this.imagenesPorId[id] || '';
  }
}
