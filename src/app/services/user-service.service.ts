import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
  private apiUrl = 'http://localhost:5069/api/Accounts/signup';

  constructor(private http: HttpClient) {}

  registerUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user); 
  }
  LoginUser(data:any):Observable<any>{
    return this.http.post<any>('http://localhost:5069/api/Accounts/Login',data);
  }
  
   
  getUserData(email:string,token:string):Observable<any>{
    const headers=new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`http://localhost:5041/api/Farmer/all`, { headers });
  }

}
 