import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CropService } from '../../services/crop.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-crops',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './crops.component.html',
  styleUrl: './crops.component.css'
})
export class CropsComponent implements OnInit{
    crops: any[] = []; 
    filteredCrops: any[] = [];
    isLoading: boolean = true;
    searchQuery: string = '';
    cropType:string='';
    noResults: boolean = false;

    constructor(private cropService: CropService,private route:ActivatedRoute) { }

    ngOnInit(): void {
      this.route.queryParams.subscribe(params => {
        this.cropType = params['cropName']; 
        this.getCrops();
        // console.log(this.cropType);
      });
      
    }
    checkNoResults(): void {
      this.noResults = this.filteredCrops.length === 0;
    }
  
    // ngDoCheck(): void {
    //   this.onSearch();
    // }

    getCrops(): void {
      if(this.cropType){
        this.cropService.getCropByType(this.cropType).subscribe({
          next:(data)=>{
            this.crops=data;
            this.filteredCrops=[...this.crops];
            this.isLoading=false;
            this.checkNoResults();
          },
          error: (err) => {
            console.error('Error fetching crops:', err);
            this.isLoading = false;
          }
        });
      }
      else{
      this.cropService.getCrops().subscribe({
        next: (data) => {
          this.crops = data;
          this.filteredCrops = [...this.crops];  
          this.isLoading = false;  
          this.checkNoResults();
          console.log(this.filteredCrops);
        },
        error: (err) => {
          console.error('Error fetching crops:', err);
          this.isLoading = false; 
        }
      });
    }
    }
    
    
    onSearch(): void {
      if (this.searchQuery.trim() === '') {
        this.filteredCrops = [...this.crops]; 
        this.noResults=false;
        console.log(this.searchQuery)
      } else {
       
        this.filteredCrops=this.crops.filter(crop=>crop.name.toLowerCase()==this.searchQuery.toLowerCase())
        this.checkNoResults();
      }
    }
    
}
