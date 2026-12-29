import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CropService {

  private apiUrl = 'http://localhost:5258/api/Crop';
  constructor(private http: HttpClient) {}

  getCrops(): Observable<any[]> {
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${sessionStorage.getItem("token")}`
    })
    return  this.http.get<any[]>(this.apiUrl,{headers});
  }

  getCropByType(cropType:string):Observable<any[]>{
    const headers=new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${sessionStorage.getItem("token")}`
    })
    return this.http.get<any[]>(`http://localhost:5258/api/Crop`,{headers});
  }
}
