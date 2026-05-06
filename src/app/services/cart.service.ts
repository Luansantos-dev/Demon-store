import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

const STORAGE_KEY = 'demons-store-cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private _items = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this._items.asReadonly();

  readonly total = computed(() =>
    this._items().reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  );

  readonly itemCount = computed(() =>
    this._items().reduce((acc, item) => acc + item.quantity, 0)
  );

  addItem(product: Product): void {
    const current = this._items();
    const existing = current.find(i => i.product.id === product.id);

    if (existing) {
      this._items.set(
        current.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      this._items.set([...current, { product, quantity: 1 }]);
    }

    this.saveToStorage();
  }

  removeOne(productId: number): void {
    const current = this._items();
    const existing = current.find(i => i.product.id === productId);

    if (!existing) return;

    if (existing.quantity <= 1) {
      this.removeProduct(productId);
      return;
    }

    this._items.set(
      current.map(i =>
        i.product.id === productId
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
    );

    this.saveToStorage();
  }

  removeProduct(productId: number): void {
    this._items.set(this._items().filter(i => i.product.id !== productId));
    this.saveToStorage();
  }

  getItemTotal(productId: number): number {
    const item = this._items().find(i => i.product.id === productId);
    return item ? item.product.price * item.quantity : 0;
  }

  private loadFromStorage(): CartItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
    } catch {
      // silently fail
    }
  }
}
