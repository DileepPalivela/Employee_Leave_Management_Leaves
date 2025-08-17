import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthServiceService } from '../../../auth.service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterModule],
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
      
          console.log('Manager login successful');
          this.route.navigate(['/manager/dashboard']);
        } ,
      error: () => {
        alert('Invalid credentials');
      }
    });
  }
}