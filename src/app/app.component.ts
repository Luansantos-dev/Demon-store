import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { ProductItemComponent } from './components/product-item/product-item.component';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';
import { CartService } from './services/cart.service';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ProductItemComponent,
    CartSummaryComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-100 flex flex-col">

      <app-header />

      <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8">

        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-xs font-semibold tracking-widest uppercase text-gray-400">Shopping Bag</h2>
            <p class="text-sm text-gray-500 mt-1">
              {{ cart.itemCount() }} {{ cart.itemCount() === 1 ? 'item' : 'itens' }} no carrinho
            </p>
          </div>
          <button
            (click)="showProducts.set(!showProducts())"
            class="text-xs font-semibold tracking-widest uppercase border border-dashed border-gray-300 px-4 py-2 hover:border-black transition-colors rounded"
          >
            {{ showProducts() ? '− Fechar catálogo' : '+ Adicionar produtos' }}
          </button>
        </div>

        @if (showProducts()) {
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 p-4 bg-white rounded-xl border border-dashed border-gray-200">
            <p class="col-span-full text-xs text-gray-400 uppercase tracking-widest mb-2">Catálogo</p>
            @for (product of products; track product.id) {
              <div class="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:border-gray-300 transition-colors">
                <img [src]="product.image" [alt]="product.name" class="w-12 h-12 object-cover rounded" />
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-semibold truncate">{{ product.name }}</p>
                  <p class="text-xs text-gray-400">R$ {{ product.price.toFixed(2) }}</p>
                </div>
                <button
                  (click)="cart.addItem(product)"
                  class="text-xs bg-black text-white px-3 py-1 rounded hover:bg-gray-800 transition-colors whitespace-nowrap"
                >+ Add</button>
              </div>
            }
          </div>
        }

        <div class="bg-white rounded-xl shadow-sm overflow-hidden">

          <div class="hidden sm:grid grid-cols-[1fr_112px_112px_112px_32px] px-6 py-3 border-b border-gray-100 bg-gray-50">
            <span class="text-xs font-semibold tracking-widest uppercase text-gray-400">Produto</span>
            <span class="text-xs font-semibold tracking-widest uppercase text-gray-400">Preço</span>
            <span class="text-xs font-semibold tracking-widest uppercase text-gray-400">Qtd.</span>
            <span class="text-xs font-semibold tracking-widest uppercase text-gray-400">Total</span>
            <span></span>
          </div>

          <div class="px-6">
            @if (cart.items().length === 0) {
              <div class="py-16 text-center">
                <p class="text-gray-400 text-sm">Seu carrinho está vazio.</p>
                <button
                  (click)="showProducts.set(true)"
                  class="mt-4 text-xs font-semibold uppercase tracking-widest underline text-gray-500 hover:text-black transition-colors"
                >
                  Ver produtos
                </button>
              </div>
            } @else {
              @for (item of cart.items(); track item.product.id) {
                <app-product-item [item]="item" />
              }
            }
          </div>

        </div>

      </main>

      <app-cart-summary />

    </div>
  `
})
export class AppComponent implements OnInit {
  cart = inject(CartService);
  productService = inject(ProductService);

  products = this.productService.getProducts();
  showProducts = signal(false);

  ngOnInit(): void {
    if (this.cart.items().length === 0) {
      this.products.forEach(p => this.cart.addItem(p));
    }
  }
}
