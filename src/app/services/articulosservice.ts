import { Injectable } from '@angular/core';
import { Articulo, ARTICULOS } from '../modelos/mock-articulos';

@Injectable({
  providedIn: 'root'
})
export class Articulosservice {
  Articulos !: Articulo[];

  constructor() {
    this.Articulos = ARTICULOS;
  }
  getArticulos(): Articulo[] {
    return this.Articulos;
  }
  getArticulo(id: string): Articulo | undefined {
    return this.Articulos.find(articulo => articulo.id === id);
  }
  guardarArticulo(articulo: Articulo): void {
    this.Articulos.push(articulo);
    console.log('Artículo guardado:', articulo); 
  }
  modificarArticulo(id: string, articuloActualizado: Articulo): void {
    const index = this.Articulos.findIndex(articulo => articulo.id === id);
    if (index !== -1) {
      this.Articulos[index] = articuloActualizado;
    }
  }
  deleteArticulo(id: string): void {
    this.Articulos = this.Articulos.filter(articulo => articulo.id !== id);
  }
  
}
