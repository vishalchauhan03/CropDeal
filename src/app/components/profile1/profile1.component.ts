import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FarmerServiceService } from '../../services/farmer-service.service';

@Component({
  selector: 'app-profile1',
  standalone: true,
  imports: [CommonModule,RouterLink,ReactiveFormsModule,FormsModule],
  templateUrl: './profile1.component.html',
  styleUrl: './profile1.component.css'
})

export class Profile1Component implements OnInit{
  cropData:any=[];
  userId:string ='';
  farmerData: any;
  isDropdownVisible = false;
  isLoggedIn = false;
  isModalVisible1 = false;
  isEditMode = false;   
  selectedCrop: any = null; 
  addressForm: FormGroup; 
  isModalVisible: boolean = false;
  isFormSubmitted: boolean = false;  
  isAddressModalVisible: boolean = false;
  isAddressFormSubmitted: boolean = false;
  bootstrap: any;
  bankForm: FormGroup;
  cropForm: FormGroup;
  bankData: any;
  addressData: any;
  public currentUrl: string = '';
  userForm: any;
  isModalVisible2: boolean=false;
  isDealerPage: boolean = false;
  isFarmerPage: boolean = false;
  isAdminPage: boolean = false;
  redirectLink: string = '';
  userEmail: string |null = '';
  userName:string |null='';
  constructor(private fb: FormBuilder,private router:Router,private crop:FarmerServiceService){
    this.userForm = this.fb.group({
      username: ['', [Validators.required]],
      accountNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
      
    });
    this.bankForm = this.fb.group({
      ifscCode: ['', Validators.required],
      accontNumber: ['', [Validators.required, Validators.pattern('^[0-9]{9,18}$')]]
    });
    this.addressForm = this.fb.group({
      address: ['', Validators.required],
    });
    this.cropForm = this.fb.group({
      cropName: ['', Validators.required],
      quantity: [0, Validators.required],
      price: [0, Validators.required],
      // location: ['', Validators.required],
    });
    this.addressForm=this.fb.group({
      address1:['',Validators.required],
    })
  }
  checkUserDashboardRole() {
    if (this.router.url.includes('dealer-dashboard')) {
      this.isDealerPage = true;
      this.isFarmerPage = false;
      this.isAdminPage = false;
    } else if (this.router.url.includes('farmer-dashboard')) {
      this.isFarmerPage = true;
      this.isDealerPage = false;
      this.isAdminPage = false;
    } else if (this.router.url.includes('dashboard')) {
      this.isAdminPage = true;
      this.isFarmerPage = false;
      this.isDealerPage = false;
    } else {
      this.isDealerPage = false;
      this.isFarmerPage = false;
      this.isAdminPage = false;
    }
  }
  
  openCropUpdateForm(crop: any): void {
    console.log('Crop update clicked', crop); 
    this.selectedCrop = crop; 
    this.cropForm.patchValue(crop); 
    this.isModalVisible1 = true; 
  }
  closeCropModal(): void {
    this.isModalVisible1 = false;
  }
  submitUpdatedCropDetails(): void {
    console.log(this.cropForm.value);
    if (this.cropForm.invalid) {
      return; 
    }
    const cropDetails = {
      cropId: this.selectedCrop.cropId,
      Name: this.cropForm.value.cropName,
      quantity: this.cropForm.value.quantity,
      price: this.cropForm.value.price,
      // location: this.cropForm.value.location,
    }
      this.crop.updateCropDetails(this.userId, this.selectedCrop.cropId, cropDetails).subscribe({
        next: (data) => {
          console.log('Crop updated successfully:', data);
          this.getCrops(); 
          this.closeCropModal();
        },
        error: (error) => {
          console.error('Error updating crop details:', error);
          this.closeCropModal(); 
        }
      });
    
  }
  
  closeModal1(): void {
    this.isModalVisible2=false;
  }
  OnEdit(): void {
    if (this.userForm.invalid) {
      return;
    }
    const updatedUser = this.userForm.value;
    console.log(updatedUser);
      this.crop.updateUserDetails(this.farmerData.email,updatedUser).subscribe({
        next: (data) => {
          alert('Profile updated successfully!');
          if(this.farmerData.password != updatedUser.password){
            this.router.navigate(['/admin-dashboard']);
          }
          
          this.closeModal1();
          this.userForm.reset();
          this.fetchFarmerDetails();
        },
        error: (err) => {
          console.error('Error updating profile:', err);
        }
      });
    
  }


  deleteCrop(cropId: number): void {
    alert("Do you want to delete the crop");
    this.crop.deleteCrop(this.userId, cropId).subscribe({
      next: (response) => {
        console.log('Crop deleted successfully');
        this.getCrops(); // Refresh the crop list
      },
      error: (error) => {
        console.error('Error deleting crop:', error);
      },
    });
  }
  setRedirectLink() {
    const currentUrl = this.router.url;
    this.redirectLink = '';
    if (currentUrl.includes('dealer-dashboard')) {
      
      this.redirectLink = '/dealer-dashboard';  
    } else if (currentUrl.includes('farmer-dashboard')) {
      
      this.redirectLink = '/farmer-dashboard'; 
    } else {
      this.redirectLink = '/dashboard';  
    }
  }
  ngOnInit(): void {
    const Id =localStorage.getItem('Id');
    this.userEmail=localStorage.getItem('userEmail');
    this.userName=localStorage.getItem('userName');
    
    this.currentUrl = this.router.url;
    this.setRedirectLink();
    this.checkUserDashboardRole();
    if (Id) {
      this.userId = Id;
      this.fetchFarmerDetails();
      this.fetchAddressDetails();
      this.fetchBankDetails();
      this.getCrops();
    }
    else {
      console.error('User email not found in localStorage');
      alert('User not logged in. Please log in again.');
    }
  }
  logout():void{
    localStorage.clear();
    this.isLoggedIn = false;
    this.router.navigate(['/']); 
  }

  closeAddressModal(): void {
    this.isAddressModalVisible = false;
  }
  toggleDropdown(): void {
    this.isDropdownVisible = !this.isDropdownVisible;
  }
  openBankAccountForm(): void {
    this.isFormSubmitted = false;
    this.isModalVisible = true;

    if (this.bankData) {
      this.bankForm.patchValue(this.bankData); 
    } else {
      this.bankForm.reset(); 
    }
  }
  openAddressForm(): void {
    this.isAddressFormSubmitted = false;  
    this.isAddressModalVisible = true;  
  
    if (this.addressData) {
      this.addressForm.patchValue(this.addressData);
    } else {
      this.addressForm.reset();
    }
  }
  
  closeModal(): void {
    this.isModalVisible = false;
  }
  
  openCropForm(): void {
    this.router.navigate(['/addCrop'],{ queryParams: { userId: this.userId } });
  }
 
  fetchFarmerDetails() {
    this.crop.getFarmerDetails(this.userId).subscribe({
      next:(data) => {
        this.farmerData = data;
        console.log(this.farmerData)
      },
      error:(error) => {
        console.error('Error fetching farmer details:', error);
      }
  });
}
fetchAddressDetails() {
  this.crop.getAddressDetails(this.userId).subscribe({
    next :(data) => {
      this.addressData = data;
    },
    error:(error) => {
      console.error('Error fetching address details:', error);
    }
});
}

fetchBankDetails() {
  this.crop.getBankDetails(this.userId).subscribe({
    next: (data) => {
      this.bankData = data;
      console.log(data)
    },
    error:(error) => {
      console.error('Error fetching bank details:', error);
    }
});
}
getCrops(){
  this.crop.getCropDetails(this.userId).subscribe({
    next:(data)=>{
      console.log(data);
      this.cropData=data;
    },
    error:(error)=>{
      console.error('Error fetching crop details:', error);
    }
  })
}
submitBankDetails(): void {
  if (this.isFormSubmitted) return;  
  this.isFormSubmitted = true;
  const bankDetails = {
    accontNumber: this.bankForm.value.accontNumber,
    ifscCode: this.bankForm.value.ifscCode,
  };
  if (this.bankData) {
    this.updateBankDetails(bankDetails);
  } else {
    const bankDetails1 = {
      accontNumber: this.bankForm.value.accontNumber,
      ifscCode: this.bankForm.value.ifscCode,
      userId: this.userId
    };
    this.addBankDetails(bankDetails1);
  }
  
}
addBankDetails(bankDetails: any) {
  console.log(bankDetails);
  this.crop.addBankDetails1(bankDetails).subscribe({
    next: (data) => {
      console.log('Bank details added successfully:', data);
      this.fetchBankDetails();
      this.closeModal();
    },
    error: (error) => {
      console.error('Error adding bank details:', error);
      this.isFormSubmitted = false;
    }
  });
}
updateBankDetails(bankDetails: any) {
  console.log(bankDetails,this.bankData.farmerId);
  this.crop.updateBankDetails(this.bankData.farmerId, bankDetails).subscribe({
    next: (data) => {
      console.log('Bank details updated successfully:', data);
      this.fetchBankDetails(); 
      this.closeModal();
    },
    error: (error) => {
      console.error('Error updating bank details:', error);
      this.isFormSubmitted = false;
    }
  });
}
addAddress(addressDetails: any): void {
  console.log(addressDetails); 

  this.crop.addAddressDetails(addressDetails).subscribe({
    next: (data) => {
      console.log('Address added successfully:', data);
      this.fetchAddressDetails(); 
      this.closeAddressModal(); 
    },
    error: (error) => {
      console.error('Error adding address details:', error);
      this.isAddressFormSubmitted = false; // Reset form submission flag in case of error
    }
  });
}

updateAddress(addressDetails: any): void {
  this.crop.updateAddressDetails(this.userId, addressDetails).subscribe({
    next: (data) => {
      console.log('Address updated successfully:', data);
      this.fetchAddressDetails(); 
      this.closeAddressModal(); 

    },
    error: (error) => {
      console.error('Error updating address details:', error);
      this.isAddressFormSubmitted = false; 
    }
  });
}
submitAddressDetails(): void {
  if (this.isAddressFormSubmitted) return;
  // this.isAddressFormSubmitted = true;

  const addressDetails = this.addressForm.value; 
  console.log(this.addressForm.value);
  if (!this.addressData?.address1) {
    console.log(addressDetails);
    const addressDetails1 = {
      address:addressDetails.address1,
      // address2: addressDetails.address2,
      // city:addressDetails.city,
      // state:addressDetails.state,
      // pinCode:addressDetails.pinCode,
      userId: this.userId
    };
    this.addAddress(addressDetails1);
  } else {
    this.updateAddress(addressDetails);
  }
}
}


