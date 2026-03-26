// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ProductService {

//   private favorites: any[] = [];

//   searchProduct(productName: string) {

//     const stores = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'];

//     const basePrice = Math.floor(30000 + Math.random() * 40000);

//     const prices = stores.map(store => ({
//       store: store,
//       price: basePrice + Math.floor(Math.random() * 5000)
//     }));

//     prices.sort((a, b) => a.price - b.price);

//     return {
//       id: Date.now(),
//       name: productName,
//       prices: prices
//     };
//   }

//   addToFavorites(product: any) {

//     const exists = this.favorites.find(p => p.name === product.name);

//     if (!exists) {
//       this.favorites.push(product);
//     }
//   }

//   getFavorites() {
//     return this.favorites;
//   }

//   removeFavorite(productName: string) {
//     this.favorites = this.favorites.filter(p => p.name !== productName);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  searchProducts(query: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/search?query=${query}`);
  }
}



