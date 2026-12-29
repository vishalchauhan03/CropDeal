import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { jsPDF } from 'jspdf';
import { FarmerServiceService } from '../../services/farmer-service.service';
import { CartsService } from '../../services/cart/carts.service';
 
 
 
@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.css'
})
export class InvoiceComponent {
  cropData: any[] = [];
  totalAmount = 0;
  dealerData: any = {};
  addressData: any = {};
  userid: any;
 
  constructor(private router: Router, private dealer:FarmerServiceService, private cartService: CartsService) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    if (state) {
      this.totalAmount = state['totalAmount'] || 0;
    }
  }
 
  ngOnInit() {
    const userId = localStorage.getItem('Id');
    if (userId) {
      this.userid = userId;
      this.fetchDealerDetails(userId);
      this.fetchAddressDetails(userId);
      this.getCropData();
    } else {
      console.error('User ID not found in local storage.');
    }
  }
 
  fetchDealerDetails(userId: string) {
    this.dealer.getFarmerDetails(this.userid).subscribe({
      next: (data: any) => (this.dealerData = data),
      error: (err: any) => console.error('Error fetching dealer details:', err)
    });
  }
  getCropData(): void {
    this.cartService.getCropData(this.userid).subscribe(
      data => {
        this.cropData = data;
      },
      error => {
        console.error('Crop data not able to fetch', error);
      }
    );
  }
 
  fetchAddressDetails(userId: string) {
    this.dealer.getAddressDetails(this.userid).subscribe({
      next: (data: any) => (this.addressData = data),
      error: (err: any) => console.error('Error in fetching the address details:', err)
    });
  }
 
  downloadInvoice() {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text('Invoice', 105, 20, { align: 'center' });
    doc.setFontSize(14);
    doc.text('Dealer Details:', 10, 40);
    doc.setFontSize(12);
    doc.text(`Name: ${this.dealerData.name}`, 10, 50);
    doc.text(`Phone Number: ${this.dealerData.phoneNumber}`, 10, 60);
    doc.text(`Email: ${this.dealerData.email}`, 10, 70);

    // Address Section - Right Aligned
    doc.setFontSize(14);
    doc.text('Delivery Address:', 190, 40, { align: 'right' });  // Right-aligned title
    doc.setFontSize(12);
    doc.text(`Address Line 1: ${this.addressData.address1}`, 190, 50, { align: 'right' });
    doc.text(`Address Line 2: ${this.addressData.address2}`, 190, 60, { align: 'right' });
    doc.text(`City: ${this.addressData.city}`, 190, 70, { align: 'right' });
    doc.text(`State: ${this.addressData.state}`, 190, 80, { align: 'right' });
    doc.text(`Pincode: ${this.addressData.pinCode}`, 190, 90, { align: 'right' });

    doc.setFontSize(14);
    doc.text('Order Details:', 10, 100);

    doc.setFontSize(12);
    let startY = 110;
    let startX = 10;
    let columnWidth = 40;

    doc.text('Crop Name', startX, startY);
    doc.text('Price', startX + columnWidth, startY);
    doc.text('Quantity', startX + columnWidth * 2, startY);
    doc.text('Total', startX + columnWidth * 3, startY);

    doc.line(startX, startY + 2, startX + columnWidth * 4, startY + 2); 

    this.cropData.forEach((item, index) => {
      let rowY = startY + (index + 1) * 10;
      doc.text(item.cropName, startX, rowY);
      doc.text(item.price.toString(), startX + columnWidth, rowY);
      doc.text(item.quantity.toString(), startX + columnWidth * 2, rowY);
      doc.text((item.price * item.quantity).toString(), startX + columnWidth * 3, rowY);
    });

    startY = 130 + this.cropData.length * 10;
    doc.setFontSize(14);
    console.log(this.totalAmount);
    doc.text(`Total Amount: ${this.totalAmount}`, 10, startY);
    doc.save('invoice.pdf');
}

}