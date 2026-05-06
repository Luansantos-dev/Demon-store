import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-gray-100">

      <!-- Produto Info -->
      <div class="flex items-center gap-4 flex-1">
        <div class="relative">
          <img
            [src]="item.product.image"
            [alt]="item.product.name"
            class="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg bg-gray-50"
          />
        </div>
        <div class="flex flex-col gap-1">
          <h3 class="font-semibold text-sm tracking-wider uppercase">{{ item.product.name }}</h3>
          <p class="text-xs text-gray-400">Art. No: {{ item.product.artNo }}</p>
          <p class="text-xs text-gray-400">Cor: {{ item.product.color }}</p>
          <p class="text-xs text-gray-400">Tamanho: {{ item.product.size }}</p>
        </div>
      </div>

      <!-- Preço unitário -->
      <div class="hidden sm:block w-28 text-sm font-medium text-gray-700">
        R$ {{ item.product.price.toFixed(2) }}
      </div>

      <!-- Quantidade -->
      <div class="flex items-center gap-3 w-28">
        <button
          (click)="cart.removeOne(item.product.id)"
          class="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:border-black hover:text-black transition-colors text-lg leading-none"
          aria-label="Remover um"
        >−</button>
        <span class="text-sm font-semibold w-4 text-center">{{ item.quantity }}</span>
        <button
          (click)="cart.addItem(item.product)"
          class="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:border-black hover:text-black transition-colors text-lg leading-none"
          aria-label="Adicionar um"
        >+</button>
      </div>

      <!-- Total do item -->
      <div class="w-28 text-sm font-semibold text-right sm:text-left">
        R$ {{ cart.getItemTotal(item.product.id).toFixed(2) }}
      </div>

      <!-- Remover produto -->
      <button
        (click)="cart.removeProduct(item.product.id)"
        class="text-gray-300 hover:text-red-500 transition-colors text-xl self-start sm:self-center"
        aria-label="Remover produto"
      >×</button>
    </div>
  `
})
export class ProductItemComponent {
  @Input() item!: CartItem;
  cart = inject(CartService);
}
