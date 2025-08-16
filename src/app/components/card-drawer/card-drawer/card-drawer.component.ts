import { Component } from '@angular/core';
import { CartService } from '../../../services/cart.service';
import { RouterLink } from '@angular/router';
import { EuroPipe } from '../../../pipes/euro.pipe';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [RouterLink, EuroPipe],
  template: `
    <div class="overlay" [class.show]="cart.open()" (click)="cart.toggle(false)"></div>
    <aside class="drawer" [class.open]="cart.open()" aria-label="Warenkorb">
      <header class="drawer-h">
        <strong>Warenkorb</strong>
        <button class="close" (click)="cart.toggle(false)" aria-label="Schließen">✕</button>
      </header>

      @if (cart.items().length === 0) {
        <div class="empty">Dein Warenkorb ist leer.</div>
      } @else {
        <ul class="list">
          @for (item of cart.items(); track item.id) {
            <li class="row">
              <img [src]="item.image" [alt]="item.title" />
              <div class="meta">
                <div class="t">{{ item.title }}</div>
                <div class="p">{{ item.price | euro }}</div>
                <div class="qty">
                  <button (click)="cart.setQty(item.id, item.qty - 1)">−</button>
                  <input type="number" min="1" [value]="item.qty" (input)="onQty(item.id, $event)"/>
                  <button (click)="cart.setQty(item.id, item.qty + 1)">+</button>
                </div>
              </div>
              <button class="rm" (click)="cart.remove(item.id)" aria-label="Entfernen">×</button>
            </li>
          }
        </ul>
        <footer class="drawer-f">
          <div class="sub">
            <span>Zwischensumme</span>
            <strong>{{ cart.subtotal() | euro }}</strong>
          </div>
          <a routerLink="/checkout" class="checkout" (click)="$event.preventDefault()">Zur Kasse (Demo)</a>
        </footer>
      }
    </aside>
  `,
  styles: [`
    .overlay { position:fixed; inset:0; background:rgba(0,0,0,.15); opacity:0; pointer-events:none; transition:opacity .2s ease; }
    .overlay.show { opacity:1; pointer-events:auto; }
    .drawer { position:fixed; top:0; right:0; width:360px; max-width:100%; height:100%; background:#fff; border-left:1px solid #eee; transform: translateX(100%); transition: transform .25s ease; display:flex; flex-direction:column; z-index:30; }
    .drawer.open { transform: translateX(0); }
    .drawer-h, .drawer-f { padding:12px; border-bottom:1px solid #eee; display:flex; align-items:center; justify-content:space-between; }
    .drawer-f { border-top:1px solid #eee; border-bottom:0; margin-top:auto; flex-direction:column; gap:12px; align-items:stretch; }
    .sub { width:100%; display:flex; align-items:center; justify-content:space-between; }
    .checkout { background:#111; color:#fff; text-align:center; padding:12px; border-radius:10px; text-decoration:none; }
    .close { background:transparent; border:0; font-size:20px; cursor:pointer; }
    .empty { padding:16px; color:#666; }
    .list { list-style:none; margin:0; padding:0; overflow:auto; }
    .row { display:grid; grid-template-columns:64px 1fr auto; gap:12px; padding:12px; border-bottom:1px solid #f2f2f2; align-items:center; }
    .row img { width:64px; height:64px; object-fit:cover; border-radius:8px; }
    .meta .t { font-weight:600; }
    .meta .p { color:#444; margin:2px 0 6px; }
    .qty { display:flex; align-items:center; gap:6px; }
    .qty input { width:56px; padding:6px; }
    .rm { background:transparent; border:0; font-size:22px; cursor:pointer; color:#999; }
  `]
})
export class CartDrawerComponent {
  constructor(public cart: CartService) {}
  onQty(id: string, ev: Event) {
    const v = parseInt((ev.target as HTMLInputElement).value || '1', 10);
    this.cart.setQty(id, isNaN(v) ? 1 : v);
  }
}