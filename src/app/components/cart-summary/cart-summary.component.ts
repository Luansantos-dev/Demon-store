import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  template: `
    <div class="bg-gray-50 border-t border-gray-200 mt-2">
      <div class="max-w-5xl mx-auto px-4 py-5">
        <div class="flex items-center justify-between gap-4">

          <button class="text-sm font-medium tracking-widest uppercase border border-gray-300 px-5 py-2 hover:bg-gray-100 transition-colors rounded">
            ← Voltar
          </button>

          <div class="flex flex-col items-center sm:items-end gap-1">
            <span class="text-xs text-gray-400 uppercase tracking-wider">Subtotal</span>
            <span class="text-lg font-bold">R$ {{ cart.total().toFixed(2) }}</span>
            @if (cart.itemCount() > 0) {
              <span class="text-xs text-gray-400">{{ cart.itemCount() }} {{ cart.itemCount() === 1 ? 'item' : 'itens' }}</span>
            }
          </div>

          <button
            class="text-sm font-semibold tracking-widest uppercase bg-black text-white px-8 py-2 hover:bg-gray-800 transition-colors rounded disabled:opacity-40 disabled:cursor-not-allowed"
            [disabled]="cart.itemCount() === 0"
          >
            Finalizar →
          </button>

        </div>
      </div>
    </div>
  `
})
export class CartSummaryComponent {
  cart = inject(CartService);
}
