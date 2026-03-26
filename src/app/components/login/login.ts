import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  login() {
    const payload = {
      email: this.email,
      password: this.password
    };

    console.log('LOGIN PAYLOAD:', payload);

    this.authService.login(payload).subscribe({
      next: (user) => {
        this.authService.setLogin(user);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('LOGIN ERROR:', err);
        alert('Invalid email or password');
      }
    });
  }
}