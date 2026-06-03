import { Routes } from '@angular/router';
import { Main } from './main/main';
import { AltaPersonasComponent } from './alta-personas/alta-personas';
import { AltaTarjetasComponent } from './alta-tarjetas/alta-tarjetas';

export const routes: Routes = [
    { path: '', component: Main, pathMatch: 'full'},
    
    { path: 'alta-personas', component: AltaPersonasComponent },

    { path: 'alta-tarjetas/:id', component: AltaTarjetasComponent }
];
