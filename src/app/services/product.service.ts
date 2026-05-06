import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 0,
      name: 'VERDANSK T-SHIRT',
      artNo: '091091001',
      color: 'Black',
      size: 'M',
      price: 120.00,
      image: 'images/verdansk-tshirt.png'
    },
    {
      id: 1,
      name: 'REAL DEMON T-SHIRT',
      artNo: '056289891',
      color: 'White',
      size: 'XL',
      price: 130.00,
      image: 'images/real-demon-tshirt.png'
    },
    {
      id: 2,
      name: 'META T-SHIRT',
      artNo: '056289892',
      color: 'White',
      size: 'XL',
      price: 115.00,
      image: 'images/meta-tshirt.png'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }
}
