import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SalesDashboardComponent } from './components/sales-dashboard/sales-dashboard.component';
import { QualityDashboardComponent } from './components/quality-dashboard/quality-dashboard.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sales', component: SalesDashboardComponent },
  { path: 'quality', component: QualityDashboardComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' } // fallback
];