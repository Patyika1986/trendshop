import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div>© {{ currentYear }} Trend‑Shop • Versand klein & schnell</div>
    </footer>
  `,
  styles: [`.footer{margin-top:40px;padding:24px 16px;border-top:1px solid #eee;color:#666;text-align:center}`]
})
export class FooterComponent {
    currentYear: number = new Date().getFullYear();
}