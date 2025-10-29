import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-subject',
  imports: [],
  templateUrl: './subject.html',
  styleUrl: './subject.scss'
})
export class Subject {
  mensaje:BehaviorSubject<string>=new BehaviorSubject('Valor inicial')

}
