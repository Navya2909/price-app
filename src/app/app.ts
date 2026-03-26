import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
// import { ProductSearchComponent } from './components/product-search/product-search';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    // ProductSearchComponent
  ]
})
export class AppComponent {}
