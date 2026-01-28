import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/auth';

  login(credentials: any){
    return this.http.post(`${this.apiUrl}/login`, credentials,{ responseType: 'text'});
  }

  saveToken(token: string){
    localStorage.setItem('token', token);
  }

  getUsername() {
  const token = localStorage.getItem('token');
  if (token) {
    const payload = JSON.parse(atob(token.split('.')[1])); 
    return payload.sub; 
  }
  return 'User';
}
}
