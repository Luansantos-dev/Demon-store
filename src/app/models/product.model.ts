export interface Product {
  id: number;
  name: string;
  artNo: string;
  color: string;
  size: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
