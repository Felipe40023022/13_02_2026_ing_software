import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina1',
  imports: [CommonModule, FormsModule],
  templateUrl: './pagina1.html',
  styleUrl: './pagina1.css',
  standalone: true,
})
export class Pagina1 {
  nuevaTarea: string = '';
  tareas: string[] = [];

  agregarTarea(): void {
    if (this.nuevaTarea.trim() !== '') {
      this.tareas.push(this.nuevaTarea.trim());
      this.nuevaTarea = '';
    } else {
      alert('Por favor escribe una tarea antes de agregar.');
    }
  }

  eliminarTarea(indice: number): void {
    this.tareas.splice(indice, 1);
  }
}
