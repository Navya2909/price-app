// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-payment',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './payment.html',
//   styleUrls: ['./payment.css']
// })
// export class PaymentComponent {

//   product: any;

//   name = '';
//   cardNumber = '';
//   expiry = '';
//   cvv = '';

//   constructor(private router: Router) {
//     this.product = history.state.product;
//   }

//   payNow() {

//     if (!this.name || !this.cardNumber || !this.expiry || !this.cvv) {
//       alert("Please fill all details");
//       return;
//     }

//     alert("Payment Successful 🎉");
//     this.router.navigate(['/dashboard']);
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class PaymentComponent {

  product: any;

  name: string = '';
  cardNumber: string = '';
  expiry: string = '';
  cvv: string = '';

  constructor(private router: Router) {
    this.product = history.state?.product;
  }

  payNow(form: NgForm) {

    // ❌ Stop if form is invalid
    if (form.invalid) {
      alert('Please enter valid payment details');
      return;
    }

    // ❌ Extra safety checks
    if (this.cardNumber.length !== 16) {
      alert('Card number must be 16 digits');
      return;
    }

    if (this.cvv.length !== 3) {
      alert('CVV must be 3 digits');
      return;
    }

    // ✅ Success
    alert('Payment Successful 🎉');
    this.router.navigate(['/dashboard']);
  }
}