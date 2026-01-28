import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Task } from '../../services/task';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
 
  username: string = '';
  private taskService = inject(Task);
  tasks: any[] = [];
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private auth = inject(Auth);
  
 
  ngOnInit(){
    this.loadTasks();
    this.username = this.auth.getUsername();
  }

  loadTasks(){
    this.taskService.getAllTasks().subscribe({
      next: (data: any) => {
        this.tasks = [...data];
        console.log("task loaded", this.tasks);

        this.cdr.detectChanges();
      
      },
      error: (err) => console.error("Error loading task:", err)
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  showModal = false;
  newTask = {title: '', status: 'Pending'};

  openModal(){
    this.showModal = true;
  }

  closeModal(){
    this.showModal = false;
    this.newTask = { title: '', status: 'Pending'};
  }

  onSubmit(){
    if(this.newTask.title){
      this.taskService.addTask(this.newTask).subscribe({
        next: () => {
          this.loadTasks();
          this.closeModal();
        },
        error: (err) => alert("Task doesn't add")
      });
    }
  }

  deleteTask(id: any) {
  if (confirm("Are you sure?")) {
    this.taskService.deleteTask(id).subscribe({
      next: (res) => {
        console.log("Deleted successfully from backend");
       
        this.loadTasks(); 
      },
      error: (err) => {
        console.error("Delete panna error varuthu:", err);
        alert("Something went wrong!");
      }
    });
  }
}
  completeTask(id: any) {
   
    this.taskService.updateTaskStatus(id, 'COMPLETED').subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => console.error("Error updating status:", err)
    });
  }




}
