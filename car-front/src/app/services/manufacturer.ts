import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Manufacturer } from '../models/manufacturer.model';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ManufacturerService {
  private apiUrl = 'http://localhost:3000/manufacturers';
  private manufacturersCache: Manufacturer[] | null = null; 

  constructor(private http: HttpClient) {}

  getManufacturers(): Observable<Manufacturer[]> {
    if (this.manufacturersCache) {
      return of(this.manufacturersCache); 
    }

    return this.http.get<Manufacturer[]>(this.apiUrl).pipe(
      tap(data => this.manufacturersCache = data) 
    );
  }
}