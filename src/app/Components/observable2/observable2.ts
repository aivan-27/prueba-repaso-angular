import { Component, Inject, OnInit } from '@angular/core';
import { Observable, Subject, Subscription } from 'rxjs';
import { Observableservice } from '../../Service/observable';

@Component({
  selector: 'app-observable2',
  imports: [],
  templateUrl: './observable2.html',
  styleUrl: './observable2.scss'
})
export class Observable2 implements OnInit {
  contador: number = 0;
  suscription!: Subscription;
  constructor( private observable: Observableservice) {
   }
  contador$: Subject<number> = new Subject<number>();
  miSuscripcion!: Subscription;

  ngOnInit() {
    this.suscribirse(); 
  
  }
  suscribirse() {
    this.miSuscripcion = this.observable.contador$.subscribe({
      next: (valor: any) => {
        this.contador = valor;
      }
    });
  }
  incrementar() {
    this.observable.incrementar();
  }

  cancelar() {
    this.miSuscripcion.unsubscribe();
  }
  completar() {
    this.observable.completar();
  }


}
