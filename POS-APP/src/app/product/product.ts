import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {

  products = [
    { id: 1, name: 'Wireless Headphones', price: 799, icon: '🎧' },
    { id: 2, name: 'Mechanical Keyboard', price: 1299, icon: '⌨️' },
    { id: 3, name: 'Wireless Mouse', price: 499, icon: '🖱️' }
  ];

  search = '';
  cartCount = 0;
  total = 0;
  message = '';

  get filteredProducts() {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  searchProduct(event: Event) {
    this.search = (event.target as HTMLInputElement).value;
  }

  addToCart(product: { name: string; price: number }) {
    this.cartCount++;
    this.total += product.price;
    this.message = product.name + ' added to cart!';
  }

  clearCart() {
    this.cartCount = 0;
    this.total = 0;
    this.message = 'Your cart has been cleared.';
  }
}
