import { Routes } from '@angular/router';
import { Home } from './pagina/home/home';
import { NotFoundComponent } from './pagina/not-found/not-found';
import { Palestras } from './pagina/palestras/palestras';
import { PoliticaPrivacidade } from './pagina/politica-privacidade/politica-privacidade';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'palestras', component: Palestras },

  { path: 'politica-de-privacidade', component: PoliticaPrivacidade },

  { path: '404', component: NotFoundComponent },
  { path: '**', redirectTo: '404' }
];
