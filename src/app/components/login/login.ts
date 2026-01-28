import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(Auth)
  private router = inject(Router)

  loginData = {username: '', password: ''};

  onLogin(){
    this.auth.login(this.loginData).subscribe({
      next: (res: string) => {
        this.auth.saveToken(res);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => alert('Login failed!')
    });
  }
  

}
