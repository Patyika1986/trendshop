import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { CartService } from '../../../services/cart.service';
import { EuroPipe } from '../../../pipes/euro.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, EuroPipe],
  template: `
    <article class="card">
      <a [routerLink]="['/product', product.id]" class="img-wrap" aria-label="Produkt ansehen">
        <img [src]="product.image" [alt]="product.title" loading="lazy" />
      </a>
      <div class="info">
        <a [routerLink]="['/product', product.id]" class="title">{{ product.title }}</a>
        <div class="price">{{ product.price | euro }}</div>
        <button class="add" (click)="cart.add(product)">In den Warenkorb</button>
      </div>
    </article>
  `,
  styles: [`
    .card { border:1px solid #eee; border-radius:14px; overflow:hidden; display:flex; flex-direction:column; background:#fff; }
    .img-wrap { display:block; aspect-ratio: 4/3; overflow:hidden; background:#fafafa; }
    .img-wrap img{ width:100%; height:100%; object-fit:cover; transition: transform .25s ease; }
    .img-wrap:hover img{ transform: scale(1.03); }
    .info { padding:12px; display:grid; gap:8px; }
    .title { color:#222; font-weight:600; text-decoration:none; min-height:2.6em; }
    .price { font-weight:700; }
    .add { background:#111; color:#fff; border:0; padding:10px 12px; border-radius:10px; cursor:pointer; }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  constructor(public cart: CartService) {}
}