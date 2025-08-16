import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../services/search.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="nav">
      <!-- src/app/components/navbar/navbar.component.ts (Template) -->
      <img src="mark.svg" alt="Trend-Shop Logo" class="logo-img" />
      <a routerLink="/" class="logo">Trend‑Shop</a>
      <input
        type="search"
        [value]="search.query()"
        (input)="search.query.set($any($event.target).value)"
        placeholder="Suche Produkte…"
        class="search"
        aria-label="Produkt suchen"
      />
      <button class="cart-btn" (click)="cart.toggle(true)">
        🛒 <span class="badge" aria-label="Artikel im Warenkorb">{{ cart.count() }}</span>
      </button>
    </header>
  `,
  styles: [`

.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #e9ecef;
  width: 100%;
}

.logo {
  flex: 0 0 auto;            /* nicht schrumpfen */
  font-weight: 700;
  text-decoration: none;
  color: #111;
  letter-spacing: 0.2px;
}

.search {
  flex: 1 1 0;                /* darf schrumpfen */
  min-width: 0;               /* *** wichtig: verhindert Überlauf *** */
  max-width: 720px;
  padding: 10px 12px;
  border: 1px solid #dfe3e8;
  border-radius: 10px;
}

.cart-btn {
  flex: 0 0 auto;             /* nicht schrumpfen */
  background: #015cddff;
  color: #ffffffff;
  border: 0;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge {
  background: #fff;
  color: #111;
  padding: 2px 8px;
  border-radius: 999px;
  font-weight: 700;
}

/* Optional: kompakter auf sehr kleinen Screens */
@media (max-width: 480px) {
  .nav { gap: 8px; padding: 10px 12px; }
  .logo { font-size: 15px; }
  .search { padding: 8px 10px; }
  .cart-btn { padding: 8px 10px; }
  .badge { padding: 0 6px; }
}

  `]
})
export class NavbarComponent {
  constructor(public search: SearchService, public cart: CartService) {}
  // navbar.component.ts

}