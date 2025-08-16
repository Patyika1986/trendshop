import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { EuroPipe } from '../../../pipes/euro.pipe';
import { CartService } from '../../../services/cart.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, EuroPipe,NgOptimizedImage ],
  template: `
    @if (!product) {
      <p>Produkt nicht gefunden.</p>
    } @else {
      <article class="pd">
        <img [src]="product.image" [alt]="product.title" decoding="async"/>
        <div class="info">
          <h1>{{ product.title }}</h1>
          <div class="price">{{ product.price | euro }}</div>
          <p class="desc">{{ product.description }}</p>
          <div class="actions">
            <button class="add" (click)="cart.add(product)">In den Warenkorb</button>
            <a routerLink="/" class="back">Weiter einkaufen</a>
          </div>
        </div>
      </article>
    }
  `,
  styles: [`
    .pd { display:grid; grid-template-columns: 1fr 1fr; gap:24px; }
    .pd img { width:100%; border-radius:14px; border:1px solid #eee; }
    .info h1 { margin:0 0 8px; }
    .price { font-weight:800; margin: 4px 0 12px; }
    .add { background:#111; color:#fff; border:0; padding:12px 16px; border-radius:10px; cursor:pointer; }
    .back { margin-left:8px; text-decoration:none; }
    @media (max-width: 900px) { .pd { grid-template-columns: 1fr; } }
  `]
})
export class ProductDetailComponent {
  constructor() {}
 public products = inject(ProductService);
 public cart = inject(CartService);
 public route = inject(ActivatedRoute)
  product = this.products.byId(this.route.snapshot.paramMap.get('id') || '');
}