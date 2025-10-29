import { Routes } from '@angular/router';
import { App } from './app';
import { Iniciocomponent } from './Components/iniciocomponent/iniciocomponent';
import { Arrticulos } from './Components/arrticulos/arrticulos';
import { Verarrticulo } from './Components/verarrticulo/verarrticulo';
import { Modificarrticulo } from './Components/modificarrticulo/modificarrticulo';
import { Borrararrticulo } from './Components/borrararrticulo/borrararrticulo';
import { Nuevoarticulo } from './Components/nuevoarticulo/nuevoarticulo';

export const routes: Routes = [
    { path: '', component: Iniciocomponent },
    { path: 'articulos', component: Arrticulos },
    { path: 'articulo/:id', component: Verarrticulo },
    { path: 'modificar/:id', component: Modificarrticulo },
    { path: 'eliminar/:id', component: Borrararrticulo },
    { path: 'guardar', component: Nuevoarticulo },
    { path: '**', redirectTo: '' }
];
