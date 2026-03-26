import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-product-search',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './product-search.html',
  styleUrls: ['./product-search.css']
})
export class ProductSearchComponent {

  searchQuery: string = '';
  productData: any;
  loading = false;

  constructor(
    private productService: ProductService,
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  searchProduct() {
    if (!this.searchQuery.trim()) return;

    this.loading = true;

    this.productService.searchProducts(this.searchQuery)
      .subscribe({
        next: (res) => {
          this.productData = res;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  addToFavorites(store: any) {

    const favoriteItem = {
      name: this.productData.productName,
      store: store.store,
      price: store.price,
      image: store.image,
      link: store.link
    };

    this.favoritesService.addFavorite(favoriteItem);
    this.router.navigate(['/dashboard']);
  }

  // ✅ NEW METHOD
  buyNow(store: any) {

    const selectedProduct = {
      name: this.productData.productName,
      store: store.store,
      price: store.price,
      image: store.image
    };

    this.router.navigate(['/payment'], {
      state: { product: selectedProduct }
    });
  }
}