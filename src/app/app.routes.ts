import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { FormulasComponent } from './pages/formulas/formulas.component';
import { ExperimentsComponent } from './pages/experiments/experiments.component';
import { GlossaryComponent } from './pages/glossary/glossary.component';
import { QuotesComponent } from './pages/quotes/quotes.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'formulas', component: FormulasComponent },
  { path: 'experiments', component: ExperimentsComponent },
  { path: 'glossary', component: GlossaryComponent },
  { path: 'quotes', component: QuotesComponent },
  { path: '**', redirectTo: '/home' }
];
