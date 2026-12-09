import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { EmpresasComponent } from './pages/empresas/empresas.component';
import { ContatoComponent } from './pages/contato/contato.component';
import { MetodoOrigemComponent } from './pages/metodo-origem/metodo-origem.component';
import { LinksComponent } from './pages/links/links.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sobre', component: AboutComponent },
  { path: 'vivencias', component: ServicesComponent },
  { path: 'servicos', redirectTo: 'vivencias', pathMatch: 'full' },
  { path: 'empresas', component: EmpresasComponent },
  { path: 'metodo-origem', component: MetodoOrigemComponent },
  { path: 'origem', redirectTo: 'metodo-origem', pathMatch: 'full' },
  { path: 'contato', component: ContatoComponent },
  { path: 'links', component: LinksComponent },
  { path: 'bio', redirectTo: 'links', pathMatch: 'full' },
  { path: 'instagram', redirectTo: 'links', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
