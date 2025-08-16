import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private _products = signal<Product[]>([]);
  private _loaded = false;

  products = computed(() => this._products());
  categories = computed(() => Array.from(new Set(this._products().map(p => p.category))).sort());

  constructor(private http: HttpClient) {
    // Lazy‑Load beim ersten Zugriff – optional auch hier direkt
    this.load();
  }

  load(): void {
    if (this._loaded) return;
    this._loaded = true;
    this.http.get<Product[]>('/products.json').subscribe({
      next: data => this._products.set(data),
      error: () => this._products.set([])
    });
  }

  byId(id: string): Product | null {
    return this._products().find(p => p.id === id) ?? null;
  }
}