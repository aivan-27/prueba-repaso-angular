import { Component } from '@angular/core';
import { Articulosservice } from '../../services/articulosservice';
import { RouterLink } from '@angular/router';
import { Articulo } from '../../modelos/mock-articulos';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nuevoarticulo',
  imports: [RouterLink, FormsModule],
  templateUrl: './nuevoarticulo.html',
  styleUrl: './nuevoarticulo.css'
})
export class Nuevoarticulo {
  nuevoArticulo !: Articulo;

  constructor(private articulosService: Articulosservice) {

  }
  onSubmit(form: any) {
    this.nuevoArticulo = {
      id: form.value.id,
      nombre: form.value.nombre,
      descripcion: form.value.descripcion,
      categoria: form.value.categoria,
      unidades: form.value.unidades,
      precio: form.value.precio
    };
    this.articulosService.guardarArticulo(this.nuevoArticulo);
    form.reset();
    alert('Artículo guardado:');
  }

} 
