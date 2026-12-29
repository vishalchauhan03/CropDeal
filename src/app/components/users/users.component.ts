import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FarmerServiceService } from '../../services/farmer-service.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink,ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit{
  successMessage: string = '';
    farmers: any[] = [];  
    bankAccount: any = {};  
    isLoading = false; 
    errorMessage: string = '';
    selectedFarmerId: number | null = null;
    isFormVisible: boolean = false;
    isLoggedIn: boolean=false;
    userId:string ='';
    isActive:boolean=false;
    isDropdownVisible:boolean=false;
    currentUserId: string = '';
    editForm: FormGroup;
    showEditModal: boolean = false;
  ngOnInit(): void {
    this.loadFarmers();
    const Id =localStorage.getItem('Id');
    if (Id) {
      this.userId = Id;
      
    }
    else {
      console.error('User email not found in localStorage');
      alert('User not logged in. Please log in again.');
    }
  }
  constructor(private router:Router,private fb: FormBuilder,private farmerService: FarmerServiceService){
      this.editForm = this.fb.group({
            username: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            accountNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
            password: [''] 
          });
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
  openEditModal(farmer: any) {
    this.currentUserId = farmer.id;
    this.editForm.patchValue({
      username: farmer.username,
      email: farmer.email,
      accountNumber: farmer.accountNumber,
      password: '' 
    });
    this.showEditModal = true;
  }
  loadFarmers() {
    this.farmerService.getFarmers().subscribe(
      (data) => {
        console.log(data);
        this.farmers = data;
        
      },
      
      (error) => {
        this.errorMessage = 'Error fetching farmers: ' + error.message; // Handle error
      }
    );
  }
  toggleActiveStatus(farmerId:string,IsActive:boolean): void {
    this.isActive = !IsActive;
    this.farmerService.updateFarmerStatus(farmerId, this.isActive).subscribe(
      (response) => {
        alert('User status updated successfully');
        this.loadFarmers();
      },
      (error) => {
        this.errorMessage = 'Failed to update status. Reverting changes.';
      }
    );
  }
  closeEditModal() {
    this.showEditModal = false;
    this.editForm.reset();
    this.currentUserId = '';
  }
  deleteFarmer(farmerId: any): void {
    const confirmDelete = window.confirm("Are you sure you want to delete");
    if(confirmDelete){
    this.farmerService.deleteFarmer(farmerId).subscribe(
      (response) => {
        this.loadFarmers();
      },
      (error) => {
        this.errorMessage = "An error occurred while deleting the farmer.";
      }
    );
  }else{
    console.log("Farmer deletion cancelled");
  }
  }
}
