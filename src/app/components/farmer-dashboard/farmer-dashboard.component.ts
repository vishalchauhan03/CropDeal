import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-farmer-dashboard',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule,ReactiveFormsModule],
  templateUrl: './farmer-dashboard.component.html',
  styleUrl: './farmer-dashboard.component.css'
})
export class FarmerDashboardComponent implements OnInit{
  isLoggedIn = false;
  isDropdownVisible = false;
  userId: string='';
  constructor(
    private router: Router
  ) {
  }
  ngOnInit(): void { 
   
  }

  logout():void{
    const confirmDelete = window.confirm("Are you sure you want to logout");
    if(confirmDelete){
      localStorage.clear();
      this.isLoggedIn = false;
      this.router.navigate(['/']); 
    }
    
  }
  toggleDropdown(): void {
    this.isDropdownVisible = !this.isDropdownVisible;
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    const isInsideDropdown = target.closest('.dropdown-container');
    if (!isInsideDropdown) {
      this.isDropdownVisible = false;
    }
  }

}
