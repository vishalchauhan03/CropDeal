import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { UserServiceService } from '../../services/user-service.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit{
  registerForm: FormGroup;
  isLoading = false;
  successMessage: string = '';
  errorMessage: string = '';
  role: string = '';
  roleId: number | null = null;

  constructor(private fb: FormBuilder, private userService: UserServiceService,private route: ActivatedRoute,private router: Router) {  
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.maxLength(40)]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
      location: ['', [Validators.required, Validators.maxLength(40)]],
      accountNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      bankIfsccode: ['', [Validators.required, Validators.maxLength(10)]],
    });
  }
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.roleId = params['roleId'];  
      if (this.roleId) {
        if (this.roleId == 1) {
          this.role = 'Farmer';
        } else if (this.roleId == 2) {
          this.role = 'Dealer';
        } else {
          this.role = '';
        }
        this.registerForm.patchValue({ role: this.role });
      }
      else {
        this.role = '';
      }
    });
  }
  get accountNumberControl() {
    return this.registerForm.get('accountNumber');
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.errorMessage = 'Please fill out the form correctly.';
      return;
    }
    this.isLoading = true;
    const user = this.registerForm.value;
    console.log(user);
    this.userService.registerUser(user).subscribe({
      next: (response) => {
        this.successMessage = 'Registration successful!';
        if (this.roleId == 1) { 
          this.registerForm.reset(); 
          alert('Registration successful! You have registered as a farmer.');
          this.router.navigate(['/admin-dashboard']);
        } else if (this.roleId == 2) { 
          this.registerForm.reset(); 
          alert('Registration successful! You have registered as a Dealer.');
          this.router.navigate(['/admin-dashboard']);
        }else{
          this.registerForm.reset();
          alert('Registration successful!');
          this.router.navigate(['/admin-dashboard']); 
        }
        this.errorMessage = '';
        this.isLoading = false;
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = 'Registration failed. Please try again.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  get f() {
    return this.registerForm.controls;
  }
}
