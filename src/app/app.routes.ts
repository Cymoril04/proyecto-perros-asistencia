import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { EspecialidadesComponent } from './features/especialidades/especialidades.component';
import { PerrosComponent } from './features/perros/perros.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio — Huellas de Esperanza' },
  {
    path: 'especialidades',
    component: EspecialidadesComponent,
    title: 'Especialidades — Huellas de Esperanza',
  },
  {
    path: 'especialidades/:id/perros',
    component: PerrosComponent,
    title: 'Nuestros perros — Huellas de Esperanza',
  },
  { path: '**', redirectTo: '' },
];
