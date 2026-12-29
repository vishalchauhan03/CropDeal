import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartsService {
  private apiUrl = 'http://localhost:5281/api/Dealer/';
  constructor(private http: HttpClient) { }
  addCropToCart(cartItem: any): Observable<any> {
    return this.http.post(`${this.apiUrl}AddToCart`, cartItem).pipe(this.handleError());
  }
  getCropData(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}GetCart/${userId}`).pipe(this.handleError());
  }
  deleteItemFromCart(itemId: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}Deleteitem/${itemId}`).pipe(this.handleError());
  }
  private handleError() {
    return catchError((error) => {
      console.error('Error occurred:', error);
      return of(error);
    });
  }
} 





