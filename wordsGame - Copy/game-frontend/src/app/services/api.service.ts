import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = 'http://192.168.201.110:3000';
  constructor(private http: HttpClient) {}

  registerPlayer(data: {
    name: string;
    region: string;
    city: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/users`, data);
  }

  getSentence(): Observable<any> {
    return this.http.get(`${this.apiUrl}/sentences/random`);
  }

  submitAnswer(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/answers`, formData);
  }
}
