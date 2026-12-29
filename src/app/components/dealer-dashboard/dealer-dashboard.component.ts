import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CropService } from '../../services/crop.service';
import { CartsService } from '../../services/cart/carts.service';

@Component({
  selector: 'app-dealer-dashboard',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './dealer-dashboard.component.html',
  styleUrl: './dealer-dashboard.component.css'
})
export class DealerDashboardComponent implements OnInit{
  crops: any[] = []; 
  selectedFruitId: string = ''; 
  showCro: boolean = false;
  userId:string ='';

  constructor(private cropService: CropService, private cartService: CartsService,private router:Router) {}
  ngOnInit(): void {
    const Id =localStorage.getItem('Id');
    if (Id) {
      this.userId = Id;
    }
  }
  navigateToCrops(cropType:string):void{
    this.router.navigate(['/crops'],{queryParams:{cropType:cropType}});
  }
  showCrops(fruitType: string) {
    this.cropService.getCropByType(fruitType).subscribe((crops) => {
      this.crops = crops;
      this.showCro = true;
    });
  }
  closeCrops() {
    this.showCro = false; 
    this.crops = [];
  }
  validateQuantity(crop: any) {
    if ((crop.userQuantity <= 0 || crop.userQuantity > crop.quantity)) {
      crop.invalidQuantity = true;
    } else {
      crop.invalidQuantity = false;
    }
  }
  addCropToCart(crop: any) {
    const cartItem = {
      userId: this.userId,
      cropId: crop.id,
      cropName: crop.name, 
      quantity: crop.userQuantity || 1, 
      price: crop.price 
    };
    // console.log(cartItem);
    this.cartService.addCropToCart(cartItem).subscribe({
      next: (response) => {
        alert('Crop added to cart successfully!');
        crop.userQuantity = null;
      },
      error: (error) => {
        console.error('Error adding crop to cart:', error);
        alert('Failed to add crop to cart.');
      }
    });
  }
  isDropdownVisible = false;
  isLoggedIn = false;
  toggleDropdown(): void {
    this.isDropdownVisible = !this.isDropdownVisible;
  }
  logout():void{
    const confirmDelete = window.confirm("Are you sure you want to logout");
    if(confirmDelete){
      localStorage.clear();
      this.isLoggedIn = false;
      this.router.navigate(['/']); 
    }
  }
}
 