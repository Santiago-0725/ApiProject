import { Routes } from '@angular/router';
import { RickList } from './apiRick/rick-list/rick-list';
import { BartList } from './apiBart/bart-list/bart-list';
import { GokuList } from './apiGoku/goku-list/goku-list';
import { RickDetails } from './apiRick/rick-details/rick-details';
import { BartDetails } from './apiBart/bart-list/bart-details/bart-details';
import { GokuDetails } from './apiGoku/goku-list/goku-details/goku-details';

export const routes: Routes = [
  { path: 'rick', component: RickList },
  { path: 'bart', component: BartList },
  { path: 'goku', component: GokuList },

  { path: 'rickDetail/:id', component: RickDetails },
  { path: 'bartDetail/:id', component: BartDetails },
  { path: 'gokuDetail/:id', component: GokuDetails },

  { path: '**', redirectTo: 'rick', pathMatch: 'full' }
];
