import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./Components/header/header";
import { FormsModule } from '@angular/forms'; // Importar FormsModule

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, FormsModule], // Agregar FormsModule aquí
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] // Corregido: styleUrls en plural
})
export class App {
  protected readonly title = signal('pruebasobservables');
}