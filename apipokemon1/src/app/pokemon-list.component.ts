import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { PokemonService } from './service/pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css'],
})
export class PokemonListComponent {
  filter = new FormControl('');

  pokemons$ = combineLatest([
this.pokemonService
      .getPokemonList(151, 0)
      .pipe(map((resp) => resp.results ?? [])),
    this.filter.valueChanges.pipe(startWith('')),
  ]).pipe(
    map(([pokemons, filter]) => {
      const term = (filter ?? '').toString().toLowerCase().trim();
      if (!term) return pokemons;
      return pokemons.filter((p: any) => p.name.toLowerCase().includes(term));
    })
  );

  constructor(private pokemonService: PokemonService) {}
}
