import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroesList } from './heroes/heroes-list/heroes-list';
import { Distancia } from './formularios/distancia/distancia';
// ... (importa los demás componentes si los tienes)

const routes: Routes = [
  { path: '', component: HeroesList },        // Ruta de inicio (Heroes)
  { path: 'heroes', component: HeroesList },  // Ruta directa
  { path: 'distancia', component: Distancia }, 
  // ... (tus otras rutas)
  
  { path: '**', redirectTo: '', pathMatch: 'full' } // Redirige lo desconocido al inicio
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }