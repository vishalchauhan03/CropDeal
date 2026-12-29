import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink ,Router} from '@angular/router';
import { FarmerServiceService } from '../../services/farmer-service.service';
// import { UserServiceService } from '../../services/user-service.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink,ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  successMessage: string = '';
  farmers: any[] = [];  
  bankAccount: any = {};  
  isLoading = false; 
  errorMessage: string = '';
  selectedFarmerId: number | null = null;
  isLoggedIn: boolean=false;
  userId:string ='';
  isDropdownVisible:boolean=false;
  currentUserId: string = '';
  constructor(private route: ActivatedRoute, private farmerService: FarmerServiceService,private router:Router) {
  
  }
  selectFarmer(farmerId: number) {
    this.selectedFarmerId = farmerId;
    
  }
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
  loadFarmers() {
    this.farmerService.getFarmers().subscribe(
      (data) => {
        this.farmers = data;
      },
      (error) => {
        this.errorMessage = 'Error fetching farmers: ' + error.message; 
      }
    );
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
}
