import { Component } from '@angular/core';
import { Articulo } from '../../modelos/mock-articulos';
import { Articulosservice } from '../../services/articulosservice';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-modificarrticulo',
  imports: [FormsModule ,RouterLink],
  templateUrl: './modificarrticulo.html',
  styleUrl: './modificarrticulo.css'
})
export class Modificarrticulo {
   
  
  constructor(private articulosService: Articulosservice,private miRutaActiva: ActivatedRoute) {
  
  }
  ngOnInit() {
  this.miRutaActiva
    .params
    .subscribe(params => {
      const id = params["id"]; // Obtener el id de la ruta
      const article = this.articulosService.getArticulo(id);
      if (article) {
        this.articulo = article;
      } else {
        // Si no se encuentra el artículo, asignar el id al objeto artículo
        this.articulo.id = id;
      }
    });
}
  articulo: Articulo = {
    id: '',
    nombre: '',
    descripcion: '',
    categoria: '',
    unidades: 0,
    precio: 0
  };
  onSubmit(form :any) {
    this.articulosService.guardarArticulo(this.articulo);
    form.reset();
    alert('Artículo guardado ✅');
  }


}
