import { Routes } from '@angular/router';
import { Lista } from './pages/lista/lista';
import { Formulario } from './pages/formulario/formulario';
import { Detalle } from './pages/detalle/detalle';

export const routes: Routes = [
    { path: '', component: Lista },
    { path: 'crear', component: Formulario },
    { path: 'editar/:id', component: Formulario },
    { path: 'detalle/:id', component: Detalle },
];
