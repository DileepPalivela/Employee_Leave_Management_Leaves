import { Component } from '@angular/core';
import { AuthServiceService } from '../auth.service.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
name = '';
  email = '';
  password = '';
  role = 'EMPLOYEE'; // default role

  constructor(private authService: AuthServiceService, private router: Router) {}

  onRegister() {
    const user = { name: this.name, email: this.email, password: this.password, role: this.role };
    this.authService.register(user).subscribe({
      next: (res) => {
        alert(res);
        this.router.navigate(['/login']); // redirect to login
      },
      error: (err) => {
        alert('Registration failed: ' + err.error);
      }
    });
  }
}
