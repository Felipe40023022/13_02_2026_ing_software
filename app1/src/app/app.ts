import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Pagina1 } from "./paginas/pagina1/pagina1";
import { Dataservice } from './servicios/dataservice';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Pagina1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('app1');
  personajes: any = { results: [] };

  constructor(private dataService: Dataservice) {}

  ngOnInit() {
    this.cargarPersonajes();
  }

  cargarPersonajes() {
    this.dataService.obtenerPersonajes().subscribe((resultado: any) => {
      this.personajes = resultado;
      console.log(this.personajes);
    });
  }

  obtenerImagen(url: string): string {
    const match = url.match(/\/pokemon\/(\d+)\//);
    const id = match ? match[1] : '';
    return id
      ? `https://raw.githubusercontent.com/PokeAPI/ /master/sprites/pokemon/${id}.png`
      : '';
  }
}