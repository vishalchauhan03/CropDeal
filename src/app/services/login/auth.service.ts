import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';
 
export interface RegisterResponse {
  isSuccess: boolean;
  message: string;
}
 
export interface LoginResponse {
  isSuccess: boolean;
  message: string;
  token: string;
}
 
export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  accountNumber: string;
  roles: string;
  location: string;
  ifscCode: string;
}
 
export interface LoginRequest {
  email: string;
  password: string;
}
 
export interface CurrentUser {
  id: string;
  email: string;
  fullName: string;
  accountNumber?: string;
  roles: string;
  location: string;
  ifscCode: string;
}
 
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5069/api';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private tokenSubject = new BehaviorSubject<string | null>(localStorage.getItem('token'));
  private currentUserSubject = new BehaviorSubject<CurrentUser | null>(null);
 
  constructor(private http: HttpClient) {
    this.isAuthenticatedSubject.next(!!this.tokenSubject.value);
    if (this.tokenSubject.value) {
      this.decodeAndSetCurrentUser(this.tokenSubject.value);
    }
  }
 
  register(userData: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.baseUrl}/Accounts/signup`, userData);
  }
 
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/Accounts/login`, credentials)
      .pipe(
        tap(response => {
          if (response.isSuccess && response.token) {
            localStorage.setItem('token', response.token);
            this.tokenSubject.next(response.token);
            this.isAuthenticatedSubject.next(true);
            this.decodeAndSetCurrentUser(response.token);
          }
        })
      );
  }
 
  logout(): void {
    localStorage.removeItem('token');
    this.tokenSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);
  }
 
  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }
 
  getToken(): string | null {
    return this.tokenSubject.value;
  }
 
  getCurrentUser(): CurrentUser | null {
    return this.currentUserSubject.value;
  }
  getauthHeader(){
    const token = localStorage.getItem('token');
    console.log(token+"sfafdasfasfsaf");
    const header = new HttpHeaders({
      'Authorization':`Bearer ${token}`
    });
    return header;
  }
 
  private decodeAndSetCurrentUser(token: string): void {
    try {
      const decodedToken: any = jwtDecode(token);
      const currentUser: CurrentUser = {
        id: decodedToken.nameid || decodedToken.sub,
        email: decodedToken.email,
        fullName: decodedToken.name,
        accountNumber: decodedToken.accountNumber,
        roles: Array.isArray(decodedToken.role) ? decodedToken.role : [decodedToken.role],
        location: decodedToken.location,
        ifscCode: decodedToken.ifscCode
      };
      this.currentUserSubject.next(currentUser);
    } catch (error) {
      console.error('Error decoding token:', error);
      this.currentUserSubject.next(null);
    }
  }
}