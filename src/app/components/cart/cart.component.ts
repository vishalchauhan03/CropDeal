import { Component, OnInit } from '@angular/core';
import { CartsService } from '../../services/cart/carts.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  paymentAmount: number = 0;
  cardNumber: string = '';
  expiryDate: string = '';
  cvv: string = '';
  expiryDateExpired: boolean = false;
  isModalOpen: boolean = false;
  cropData: any[] = [];
  userId: string = '';
  constructor(private cartService: CartsService, private router: Router) { }
  ngOnInit(): void {
    const Id = localStorage.getItem('Id');
    if (Id) {
      this.userId = Id;
    }
    console.log(this.cropData);
    this.getCropData();
  }
  getTotal(): number {
    return this.cropData.reduce((total, item) => total + (item.quantity * item.price), 0);
  }

  submitPayment() {
    console.log('Payment details:', {
      amount: this.paymentAmount,
      cardNumber: this.cardNumber,
      expiryDate: this.expiryDate,
      cvv: this.cvv
    });

    alert("Payment Successfully");
    this.router.navigate(['dealer-dashboard/invoice'], {
      state: {
        totalAmount: this.paymentAmount
      }
    });
    this.closePaymentModal();

    this.cardNumber = '';
    this.expiryDate = '';
    this.cvv = '';
  } openPaymentModal() {
    this.paymentAmount = this.getOverallTotal();
    this.isModalOpen = true;
  }
  validateExpiryDate() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    if (this.expiryDate) {
      const expiryMonth = parseInt(this.expiryDate.slice(0, 2));
      const expiryYear = parseInt(this.expiryDate.slice(3, 5));

      const fullExpiryYear = 2000 + expiryYear;
      if (fullExpiryYear < currentYear || (fullExpiryYear === currentYear && expiryMonth < currentMonth)) {
        this.expiryDateExpired = true;
      } else {
        this.expiryDateExpired = false;
      }
    }
  }
  closePaymentModal() {
    this.isModalOpen = false;
  }
  updateCart(index: number): void {
    const updatedItem = this.cropData[index];
    console.log('Item updated:', updatedItem);
  }
  removeFromCart(index: number): void {
    const itemId = this.cropData[index].id;
    if (confirm('Are you sure you want to remove this item from the cart?')) {
      this.cropData.splice(index, 1);
      console.log('Item removed from frontend:', this.cropData);
      this.cartService.deleteItemFromCart(itemId).subscribe(
        (response) => {
          console.log('Item removed from backend:', response);
        },
        (error) => {
          console.error('Error deleting item from backend:', error);
        }
      );
    }
  }
  getCropData(): void {
    this.cartService.getCropData(this.userId).subscribe(
      data => {
        this.cropData = data;
      },
      error => {
        console.error('Error fetching crop data', error);
      }
    );
  }
  isDropdownVisible = false;
  isLoggedIn = false;
  toggleDropdown(): void {
    this.isDropdownVisible = !this.isDropdownVisible;
  }
  logout(): void {
    localStorage.clear();
    this.isLoggedIn = false;
    this.router.navigate(['/']);
  }
  updateQuantity(index: number, change: number) {
    const newQuantity = this.cropData[index].quantity + change;
    if (newQuantity >= 1) {
      this.cropData[index].quantity = newQuantity;
      this.updateCart(index);
    }
  }
  getOverallTotal(): number {
    return this.cropData.reduce((total, item) => total + (item.quantity * item.price), 0);
  }

}
