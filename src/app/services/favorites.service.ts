// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class FavoritesService {

//   private favorites: any[] = [];

//   getFavorites() {
//     return this.favorites;
//   }

//   addFavorite(product: any) {
//     const exists = this.favorites.find(
//       p => p.name === product.name && p.store === product.store
//     );

//     if (!exists) {
//       this.favorites.push(product);
//     }
//   }

//   removeFavorite(product: any) {
//     this.favorites = this.favorites.filter(
//       p => !(p.name === product.name && p.store === product.store)
//     );
//   }
// }
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private key = 'favorites';

  getFavorites(): any[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  addFavorite(product: any) {
    const favorites = this.getFavorites();

    const exists = favorites.find(
      p => p.name === product.name && p.store === product.store
    );

    if (!exists) {
      favorites.push(product);
      localStorage.setItem(this.key, JSON.stringify(favorites));
    }
  }

  removeFavorite(product: any) {
    let favorites = this.getFavorites();

    favorites = favorites.filter(
      p => !(p.name === product.name && p.store === product.store)
    );

    localStorage.setItem(this.key, JSON.stringify(favorites));
  }
}