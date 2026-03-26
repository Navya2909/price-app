import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api';

  isLoggedIn = false;

  constructor(private http: HttpClient) {
    const user = localStorage.getItem('user');
    this.isLoggedIn = !!user;
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  setLogin(user: any) {
    this.isLoggedIn = true;
    localStorage.setItem('user', JSON.stringify(user));
  }
logout() {
  this.isLoggedIn = false;
  localStorage.removeItem('user');
}
}
