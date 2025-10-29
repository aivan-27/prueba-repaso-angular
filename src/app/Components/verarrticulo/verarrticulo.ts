import { Component } from '@angular/core';
import { Articulo } from '../../modelos/mock-articulos';
import { Articulosservice } from '../../services/articulosservice';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-verarrticulo',
  imports: [RouterLink],
  templateUrl: './verarrticulo.html',
  styleUrl: './verarrticulo.css'
})
export class Verarrticulo {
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
}