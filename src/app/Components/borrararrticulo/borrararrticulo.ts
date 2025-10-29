import { Component } from '@angular/core';
import { Articulosservice } from '../../services/articulosservice';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Articulo } from '../../modelos/mock-articulos';

@Component({
  selector: 'app-borrararrticulo',
  imports: [  RouterLink],
  templateUrl: './borrararrticulo.html',
  styleUrl: './borrararrticulo.css'
})
export class Borrararrticulo {
   articulo!: Articulo ;
  constructor( private articulosService: Articulosservice, private miRutaActiva: ActivatedRoute) {
  }
  ngOnInit(){
    this.miRutaActiva
    .params
    .subscribe(params => {
      const article = this.articulosService.getArticulo(params["id"]);
      if (article) {
        this.articulo = article;
      }
    })
  }

  borrarArticulo(id: string) {
    this.articulosService.deleteArticulo(id);
    alert('Artículo borrado ✅');
    
  }
  cancelar() {
    alert('Operación cancelada ❌');
  }

}
