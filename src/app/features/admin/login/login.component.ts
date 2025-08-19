import { Component } from '@angular/core';
import { AuthServiceService } from '../../../auth.service.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
email = '';
  password = '';

  constructor(private route: Router, private authService: AuthServiceService) {}

 onLogin() {
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        console.log('Admin login successful');
        this.route.navigate(['/admin/dashboard']);
      },
      error: () => {
        alert('Invalid credentials');
      }
    });
  }
}
