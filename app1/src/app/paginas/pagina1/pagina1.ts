import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-pagina1',
  standalone: true,
  imports: [],
  templateUrl: './pagina1.html',
  styleUrl: './pagina1.css',
})
export class Pagina1 {
  nombre: string  = 'juan';

  cambiarNombre() {
    if(this.nombre === 'juan') {
      this.nombre = 'maria';
    } else {
      this.nombre = 'juan';
    }
  }

  
}
