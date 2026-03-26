// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './register.html',
//   styleUrls: ['./register.css']
// })
// export class RegisterComponent {

//   name = '';
//   email = '';
//   password = '';

//   constructor(
//     private router: Router,
//     private authService: AuthService
//   ) {}

//   createAccount() {
//     if (!this.name || !this.email || !this.password) {
//       alert('All fields are required');
//       return;
//     }

//     const user = {
//       name: this.name,
//       email: this.email
//     };

//     localStorage.setItem('user', JSON.stringify(user));
//     localStorage.setItem('isNewUser', 'true');

//     this.authService.login(); // ✅ mark user as logged in
//     this.router.navigate(['/dashboard']);
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  createAccount() {
    // Frontend validation (just in case)
    if (!this.email.includes('@')) {
      alert('Email must include @');
      return;
    }

    const payload = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.authService.register(payload).subscribe({
      next: (user) => {
        this.authService.setLogin(user);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert('Registration failed: ' + err.error);
      }
    });
  }
}
