import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Task {
  private http = inject(HttpClient)
  private apiUrl = 'http://localhost:8080/api/tasks';

  getAllTasks(){
    return this.http.get(`${this.apiUrl}/all`);
  }

  addTask(taskData: any){
    return this.http.post(`${this.apiUrl}/add`, taskData);
  }

  deleteTask(id: any) {
  return this.http.delete(`${this.apiUrl}/delete/${id}` ,{responseType: 'text'});
}
  updateTaskStatus(id: number, status: string) {
    return this.http.put(`${this.apiUrl}/update/${id}?status=${status}`, {}, { responseType: 'text' });
  }
}
