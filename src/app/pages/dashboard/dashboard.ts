import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  favorites: any[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favorites = this.favoritesService.getFavorites();
  }

  removeFavorite(product: any) {
    this.favoritesService.removeFavorite(product);
    this.loadFavorites();
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  // ✅ NEW METHOD (same logic as product search)
  buyFromDashboard(product: any) {

    const selectedProduct = {
      name: product.name,
      store: product.store,
      price: product.price,
      image: product.image
    };

    this.router.navigate(['/payment'], {
      state: { product: selectedProduct }
    });
  }
}
