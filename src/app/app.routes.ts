// import { Routes } from '@angular/router';
// import { HomeComponent } from './pages/home/home';
// import { ProductSearchComponent } from './components/product-search/product-search';
// import { TrendingDealsComponent } from './components/trending-deals/trending-deals';
// import { Login } from './components/login/login';
// import { RegisterComponent } from './pages/register/register';
// import { DashboardComponent } from './pages/dashboard/dashboard';
// import { AuthGuard } from './services/auth.guard';   // ✅ FIXED

// export const routes: Routes = [

//   { path: 'home', component: HomeComponent },

//   {
//     path: 'dashboard',
//     component: DashboardComponent,
//     canActivate: [AuthGuard]
//   },

//   { path: 'login', component: Login },
//   { path: 'register', component: RegisterComponent },
//   { path: 'categories', component: ProductSearchComponent },
//   { path: 'deals', component: TrendingDealsComponent },

//   { path: '', redirectTo: 'home', pathMatch: 'full' },
//   { path: '**', redirectTo: 'home' },
// ];
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductSearchComponent } from './components/product-search/product-search';
import { TrendingDealsComponent } from './components/trending-deals/trending-deals';
import { Login } from './components/login/login';
import { RegisterComponent } from './pages/register/register';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { PaymentComponent } from './components/payment/payment';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [

  { path: 'home', component: HomeComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },

  { path: 'payment', component: PaymentComponent },

  { path: 'login', component: Login },
  { path: 'register', component: RegisterComponent },
  { path: 'categories', component: ProductSearchComponent },
  { path: 'deals', component: TrendingDealsComponent },

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];