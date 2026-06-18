import { Component } from '@angular/core';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { Producto } from '../../models/producto/producto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  imports: [ProductoCard,CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  
  productos: Producto[] = [
{ id: 1, nombre: 'Remera', precio: 3500, descripcion: 'Talle M', imagen: 'remera.jpg' },
{ id: 2, nombre: 'Campera', precio: 12000, descripcion: 'Abrigo invierno', imagen: 'campera.jpg' },
// ... completar con los productos del tema elegido
];


onAgregar(producto: Producto) {
    console.log('Producto agregado:', producto);
  }
}
