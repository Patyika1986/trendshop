import { Component, computed, inject } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { ProductCardComponent } from '../../../components/product-card/product-card/product-card.component';
import { SearchService } from '../../../services/search.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [ProductCardComponent],
  template: `
    <section class="filters">
      <button class="chip" [class.active]="search.category()===null" (click)="search.category.set(null)">Alle</button>
      @for (cat of categories(); track cat) {
        <button class="chip" [class.active]="search.category()===cat" (click)="search.category.set(cat)">{{ cat }}</button>
      }
    </section>

    @if (filtered().length === 0) {
      <p>Keine Produkte gefunden. Passe Suche oder Filter an.</p>
    } @else {
      <section class="grid">
        @for (p of filtered(); track p.id) { <app-product-card [product]="p"/> }
      </section>
    }
  `,
  styles: [`
    .filters { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px; }
    .chip { padding:8px 12px; border:1px solid #dfe3e8; border-radius:999px; background:#fff; cursor:pointer; }
    .chip.active { background:#111; color:#fff; border-color:#111; }
    .grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:16px; }
  `]
})
export class HomePageComponent {
    private productService = inject(ProductService);
  constructor(public search: SearchService) {}

  categories = this.productService.categories;

  filtered = computed(() => {
    const q = this.search.query().toLowerCase().trim();
    const cat = this.search.category();
    let list = this.productService.products();
    if (q) list = list.filter(p => (p.title + ' ' + p.description + ' ' + (p.tags||[]).join(' ')).toLowerCase().includes(q));
    if (cat) list = list.filter(p => p.category === cat);
    return list;
  });

}