import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServiceService } from '../../../services/user-service.service';

@Component({
  selector: 'app-login',
  standalone: true, 
  imports: [CommonModule, FormsModule,RouterLink,ReactiveFormsModule],  
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{
  email: string = '';
  password: string = '';
  loginError: boolean = false;

  constructor(private router: Router,private formBuilder:FormBuilder) {}
   auth = inject(UserServiceService)
   userForm:FormGroup=new FormGroup({});

   setFormState() {
    this.userForm = this.formBuilder.group({
     
      email: [
        '',
        [Validators.required]
      ],
      password: [
        '',
        [Validators.required]
      ],
    });
  }
  ngOnInit():void{
    this.setFormState();
  }
  LoginformValues:any;

  onLogin() {
    if (this.userForm.invalid) {
      alert('Please fill all the required fields');
      return;
    }
 
    const formData = this.userForm.value;
 
    this.auth.LoginUser(formData).subscribe({
      next: (res: any) => {
        console.log('Login response:', res);
        console.log('Login response:', res);
        localStorage.setItem('loginToken', res.token);
        localStorage.setItem('userEmail', res.user.email);
        localStorage.setItem('Id',res.user.userId);
        localStorage.setItem('userRole', res.role.roleName);
        localStorage.setItem('userName', res.user.username);
        
        alert('Login successful!');
 
        const userRole = res.role;
        console.log('User role:', userRole.roleName);

        if (userRole.roleName === 'Farmer') {
          this.router.navigateByUrl('/farmer-dashboard');
        } else if (userRole.roleName === 'Dealer') {
          this.router.navigateByUrl('/dealer-dashboard');
        } else if (userRole.roleName === 'Admin') {
          this.router.navigateByUrl('/dashboard');
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        alert('Login failed. Please check your credentials.');
      }
    });
  }

 
}
