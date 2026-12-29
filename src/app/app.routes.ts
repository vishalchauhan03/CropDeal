import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProfileComponent } from './components/profile/profile.component';
import { AboutComponent } from './components/about/about.component';
import { CropsComponent } from './components/crops/crops.component';
import { RegisterComponent } from './components/register/register.component';
import { FarmerDashboardComponent } from './components/farmer-dashboard/farmer-dashboard.component';
import { DealerDashboardComponent } from './components/dealer-dashboard/dealer-dashboard.component';
import { Profile1Component } from './components/profile1/profile1.component';
import { AddcropComponent } from './components/addcrop/addcrop.component';
import { CartComponent } from './components/cart/cart.component';
import { InvoiceComponent } from './components/invoice/invoice.component';
import { UsersComponent } from './components/users/users.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'crops', component: CropsComponent },
    { path: 'register', component: RegisterComponent },
    {path:'profile',component:ProfileComponent},
    
    { path: 'profile1', component: Profile1Component, children: [
        { path: 'about', component: AboutComponent }, 
      ] },
  
    {
      path: 'admin-dashboard',
      children: [
        { path: '', component: LoginComponent }, 
        { path: 'profile1', component: Profile1Component },
      ]
    },
    {
      path: 'dealer-dashboard',
      children: [
        { path: '', component: DealerDashboardComponent }, 
        { path: 'profile1', component: Profile1Component },
        { path: 'crops', component: CropsComponent },
        { path: 'cart', component: CartComponent },
        { path: 'invoice', component: InvoiceComponent },
        { path: 'about', component: AboutComponent }, 
      ]
    },
    {
      path: 'farmer-dashboard',
      children: [
        { path: '', component: FarmerDashboardComponent }, 
        { path: 'profile1', component: Profile1Component },
        
      ]
    },
  
    { path: 'addCrop', component: AddcropComponent },
    
    { path: 'dashboard', 
      children:[
      {path:'',component: DashboardComponent },
      {path:'profile1',component:Profile1Component}
    ]},
    {path:'user',component:UsersComponent}
  ];
  