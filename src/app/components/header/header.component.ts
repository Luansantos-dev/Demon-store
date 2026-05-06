import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="bg-white border-b border-gray-200">
      <div class="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold tracking-widest uppercase">Demon's Store</h1>
        <nav class="flex items-center gap-6">
          @if (cart.itemCount() > 0) {
            <span class="text-xs font-semibold bg-black text-white rounded-full px-2 py-0.5">
              {{ cart.itemCount() }} {{ cart.itemCount() === 1 ? 'item' : 'items' }}
            </span>
          }
          <a href="#" class="text-sm font-medium tracking-widest uppercase text-gray-700 hover:text-black transition-colors">Login</a>
          <a href="#" class="text-sm font-medium tracking-widest uppercase text-gray-700 hover:text-black transition-colors">Help</a>
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  cart = inject(CartService);
}
