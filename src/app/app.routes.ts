import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home/home.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail/product-detail.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Trend‑Shop' },
  { path: 'product/:id', component: ProductDetailComponent, title: 'Produkt' },
  { path: '**', redirectTo: '' }
];