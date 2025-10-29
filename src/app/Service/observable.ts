import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class Observableservice {
  private contadorSubject = new BehaviorSubject<number>(0);
  contador$: Observable<number> = this.contadorSubject.asObservable();
  constructor() { }
  incrementar(){
    this.contadorSubject.next(this.contadorSubject.value + 1);
  }
  completar(){
    this.contadorSubject.complete();
  }
  

  
}
