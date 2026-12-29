import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FarmerServiceService } from '../../services/farmer-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-addcrop',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  templateUrl: './addcrop.component.html',
  styleUrl: './addcrop.component.css'
})
export class AddcropComponent implements OnInit{
  cropForm: FormGroup;
  userId:string ='';
  isSubmitting: boolean = false; 
  farmerId:number=0;

  constructor(private fb: FormBuilder,private router:Router,private crop:FarmerServiceService,private route:ActivatedRoute){
    this.route.queryParams.subscribe(params => {
      this.userId = params['userId'];  
    }); 
    
    this.cropForm = this.fb.group({
              Name: ['', [Validators.required]],
              quantity: [null, [Validators.required, Validators.min(0)]],
              price: [null, [Validators.required, Validators.min(0)]],
              userId: this.userId
            });
    }
  ngOnInit(): void {
    console.log('User ID:', this.userId);
    this.crop.getFarmerDetails(this.userId).subscribe(data=>{
      console.log('User Data:', data);
      this.farmerId=data.farmerId;
    })
  }
  onCropSubmit(): void {
    if (this.cropForm.invalid) {
      alert('Please fill out the crop form correctly!');
      return;
    }
    this.isSubmitting = true;
    const cropData={
      Name:this.cropForm.value.Name,
      quantity:this.cropForm.value.quantity,
      price:this.cropForm.value.price,
      cropId:Math.floor(Math.random() * 1000),
      farmerId:this.farmerId

    }
    this.crop.saveCrop(cropData).subscribe({
      next: (response) => {
        alert('Crop details added successfully!');
        this.cropForm.reset();
        this.router.navigate(['/farmer-dashboard/profile1']); 
        this.isSubmitting = false;
      },
      error: (err) => {
        alert('Failed to add crop details. Please try again.');
        this.isSubmitting = false;
      }
    });
  }
  closeCropForm():void{
    this.router.navigate(['/farmer-dashboard/profile1']);
  }
  

}

