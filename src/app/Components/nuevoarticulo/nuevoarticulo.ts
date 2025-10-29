import { Component } from '@angular/core';
import { Articulosservice } from '../../services/articulosservice';
import { RouterLink } from '@angular/router';
import { Articulo } from '../../modelos/mock-articulos';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nuevoarticulo',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './nuevoarticulo.html',
  styleUrls: ['./nuevoarticulo.css']
})

export class Nuevoarticulo {
  nuevoArticulo: Articulo = {
    id: '',
    nombre: '',
    descripcion: '',
    categoria: '',
    unidades: 0,
    precio: 0
  };

  constructor(private articulosService: Articulosservice) { }

  onSubmit(form :any) {
    console.log('Formulario enviado:', this.nuevoArticulo); // Verificar en consola
    this.articulosService.guardarArticulo(this.nuevoArticulo);
    form.reset(); // Reiniciar el formulario
    alert('Artículo guardado ✅');
  }
}
