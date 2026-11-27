import { Component, OnInit } from '@angular/core';
import { DragonBallService } from '../Service';
import { IHeroes } from '../heroes';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  heroes: IHeroes[] = [];
  loading: boolean = false;
  error: string | null = null;
  currentPage: number = 1;
  totalPages: number = 1;
  
  listFilter: string = '';
  filtroRace: string = '';
  filtroGender: string = '';
  filtroAffiliation: string = '';

  constructor(private dbService: DragonBallService) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.loading = true;
    this.error = null; // Limpia errores anteriores
    this.dbService.getCharacters(this.currentPage, 10).subscribe({
      next: (res: any) => {
        this.heroes = res.items;
        this.totalPages = res.meta.totalPages;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'No se pudo cargar la lista de personajes. Revisa tu conexión.';
        this.loading = false;
      }
    });
  }

  aplicarFiltros(): void {
    const hayFiltro = this.listFilter || this.filtroRace || this.filtroGender || this.filtroAffiliation;
    if (!hayFiltro) {
      this.currentPage = 1;
      this.loadCharacters();
      return;
    }
    
    this.loading = true;
    this.error = null; // Limpia errores anteriores
    this.dbService.filterCharacters({
      name: this.listFilter,
      race: this.filtroRace,
      gender: this.filtroGender,
      affiliation: this.filtroAffiliation
    }).subscribe({
      next: (res: any) => {
        // La API a veces devuelve un arreglo directo al filtrar y a veces un objeto.
        this.heroes = Array.isArray(res) ? res : res.items;
        this.totalPages = 1;
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'La API tardó demasiado en responder o no encontró resultados.';
        this.loading = false;
      }
    });
  }

  cambiarPagina(delta: number): void {
    const nueva = this.currentPage + delta;
    if (nueva >= 1 && nueva <= this.totalPages) {
      this.currentPage = nueva;
      this.loadCharacters();
    }
  }
}