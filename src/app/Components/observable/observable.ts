import { Component, Inject } from '@angular/core';
import { Observable, Subject, Subscription } from 'rxjs';
import { Observableservice } from '../../Service/observable';

@Component({
  selector: 'app-observable',
  imports: [],
  templateUrl: './observable.html',
  styleUrls: ['./observable.scss']
})
export class ObservableComponent {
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
  ngOnDestroy() {
    this.miSuscripcion.unsubscribe();
  }

}
export { Observable };

