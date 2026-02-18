import { Routes } from "@angular/router";

export const HOME_ROUTES: Routes = [
    { path: '', loadComponent: () => import('./inicio/inicio.component').then(m => m.InicioComponent)},
]