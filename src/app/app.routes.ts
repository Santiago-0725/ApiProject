import { Routes } from '@angular/router';
import { RickList } from './apiRick/rick-list/rick-list';

export const routes: Routes = [
  { path: '', redirectTo: 'rick', pathMatch: 'full' },
  { path: 'rick', component: RickList },
  { path: '**', redirectTo: 'rick' }
];
