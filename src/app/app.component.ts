import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CartDrawerComponent } from '../app/components/card-drawer/card-drawer/card-drawer.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CartDrawerComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
    <app-cart-drawer></app-cart-drawer>
    <app-footer></app-footer>
  `,
  styles: [`.container{max-width:1100px;margin:0 auto;padding:16px}`]
})
export class AppComponent {}