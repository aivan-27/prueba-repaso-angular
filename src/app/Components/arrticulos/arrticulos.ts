import { Component } from '@angular/core';
import { Articulo } from '../../modelos/mock-articulos';
import { Articulosservice } from '../../services/articulosservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-arrticulos',
  imports: [RouterLink],
  templateUrl: './arrticulos.html',
  styleUrl: './arrticulos.css'
})
export class Arrticulos {
  Articulos!: Articulo[];

  constructor(private articulosService: Articulosservice) {
    this.Articulos = this.articulosService.getArticulos();
  }
 


}
