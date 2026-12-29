import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FarmerServiceService {
  private apiUrl = 'http://localhost:5271/api/Farmer/all'; 
  private farmerApiUrl = 'http://localhost:5271/api/Farmer';

  constructor(private http: HttpClient) {}

  getFarmers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  private apiUrl1='http://localhost:5271/api/Farmer';
  saveBankAccount(bankAccount: any): Observable<any> {
    return this.http.post<any>(this.apiUrl1,bankAccount);
  }

  private apiUrl2='http://localhost:5041/api/Admin/DeleteUser';
  deleteFarmer(farmerId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl2}/${farmerId}`);
  }
  updateFarmerStatus(farmerId: string, isActive: boolean): Observable<any> {
    const url = `http://localhost:5271/api/Farmer/update-status/${isActive}`;
  
    return this.http.put(url,{},{ responseType: 'text' }).pipe(
      catchError((error) => {
        console.error('Error updating status', error);
        return of(error); 
      })
    );
  }
  private apiUrl3='http://localhost:5271/api/Farmer/publish-crop';
  saveCrop(cropData: any): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.post(`${this.apiUrl3}`,cropData,{headers}).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
    
  }
  getFarmerDetails(userId:string): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    console.log('Headers:', headers);
    return this.http.get(`http://localhost:5271/api/Farmer/${userId}`,{headers});
  }
  private addressApiUrl = 'http://localhost:5271/api/Farmer';
  private bankApiUrl = 'http://localhost:5271/api/Farmer';
 
  getAddressDetails(userId: string): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.get(`${this.addressApiUrl}/${userId}`,{headers});
  }
 
  getBankDetails(userId: string): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.get(`${this.bankApiUrl}/${userId}`,{headers});
  }
  private cropApiUrl='http://localhost:5258/api/Crop';
  getCropDetails(userId:string):Observable<any[]>{
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.get<any[]>(`${this.cropApiUrl}`,{headers});
  }
  private api='http://localhost:5271/api/Farmer';
  updateUser(userData: any): Observable<any> {
    return this.http.put(`${this.api}/${userData.email}`, userData);
  }
  private apiUrl5='http://localhost:5271/api/Farmer/update';
  updateBankDetails(farmerId: string, bankDetails: any): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    const newData={
      farmerId:farmerId,
      userId: 0,
      location: "",
      accountNumber:`${bankDetails.accontNumber}`,
      bankIfsccode: bankDetails.ifscCode,
      
    };
    console.log('Sending bank details:', bankDetails);
    console.log('Sending bank details:', newData);
    return this.http.put(`${this.apiUrl5}/${farmerId}`,newData, {headers});
  }
  private apiUr = 'http://localhost:5271/api/Farmer';
  addBankDetails1(bankDetails: any):Observable<any> {
    console.log('Sending bank details:', bankDetails);
    return this.http.post(this.apiUr, bankDetails).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
  }
  private apiUrll = 'http://localhost:5271/api/Farmer';
  addAddressDetails(addressDetails: any):Observable<any> {
    return this.http.post(this.apiUrll, addressDetails).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
  }

  private apiUrl6='http://localhost:5271/api/Farmer';
  updateAddressDetails(userId: string, addressDetails: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl6}/${userId}`, addressDetails).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
  }
  private apiUrl7='http://localhost:5258/api/Crop';
  updateCropDetails(userId: string, cropId: string, cropDetails: any) {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.put<any>(`${this.apiUrl7}/${cropId}`,cropDetails,{headers}).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
  }
  private apiUrl8='http://localhost:5258/api/Crop';
  deleteCrop(userId: string, cropId: number): Observable<any> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${localStorage.getItem("loginToken")}`
    })
    return this.http.delete<any>(`${this.apiUrl8}/${cropId}`, {headers}).pipe(
      catchError((error)=>{
        console.error('Error updating status', error);
        return of(error); 
      }
      ));
  }
  private apiUrl9='http://localhost:5271/api/Farmer';
  updateUserDetails(userEmail: string, updatedUser: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl9}/${userEmail}`, updatedUser);
  }
  
}
