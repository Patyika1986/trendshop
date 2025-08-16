import { Injectable, computed, effect, signal, inject, PLATFORM_ID } from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import { Product } from '../models/product';

export interface CartItem { id: string; title: string; image: string; price: number; qty: number; }

@Injectable({ providedIn: 'root' })
export class CartService {
  private platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'cart';

  // Kleiner Storage-Wrapper: no-op auf dem Server
  private storage = {
    get: (k: string) => isPlatformBrowser(this.platformId) ? localStorage.getItem(k) : null,
    set: (k: string, v: string) => { if (isPlatformBrowser(this.platformId)) { try { localStorage.setItem(k, v); } catch {} } },
    remove: (k: string) => { if (isPlatformBrowser(this.platformId)) { try { localStorage.removeItem(k); } catch {} } },
  };

  private _items = signal<CartItem[]>(this.readInitial());
  readonly items = computed(() => this._items());

  readonly count = computed(() => this._items().reduce((s, i) => s + i.qty, 0));
  readonly subtotal = computed(() => this._items().reduce((s, i) => s + i.qty * i.price, 0));

  private _open = signal(false);
  readonly open = computed(() => this._open());

  constructor() {
    // Client-Hydration: Falls SSR mit [] startete, aber im Browser bereits etwas gespeichert ist
    if (isPlatformBrowser(this.platformId)) {
      const raw = this.storage.get(this.storageKey);
      if (raw) {
        try { this._items.set(JSON.parse(raw)); } catch {}
      }

      // Persistenz nur im Browser
      effect(() => {
        this.storage.set(this.storageKey, JSON.stringify(this._items()));
      });
    }
  }

  toggle(open?: boolean) {
    this._open.set(open ?? !this._open());
  }

  add(product: Product, qty = 1) {
    const items = [...this._items()];
    const idx = items.findIndex(i => i.id === product.id);
    if (idx > -1) items[idx] = { ...items[idx], qty: items[idx].qty + qty };
    else items.push({ id: product.id, title: product.title, image: product.image, price: product.price, qty });
    this._items.set(items);
    this._open.set(true);
  }

  setQty(id: string, qty: number) {
    const items = this._items().map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i);
    this._items.set(items);
  }

  remove(id: string) {
    this._items.set(this._items().filter(i => i.id !== id));
  }

  clear() { this._items.set([]); }

  // Liest initial – auf dem Server immer [], im Browser ggf. gespeicherte Daten
  private readInitial(): CartItem[] {
    const raw = this.storage.get(this.storageKey);
    if (!raw) return [];
    try { return JSON.parse(raw) as CartItem[]; } catch { return []; }
  }
}
