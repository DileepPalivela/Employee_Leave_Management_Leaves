import { Component } from '@angular/core';
import { AuthServiceService } from '../../../auth.service.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 email = '';
password = '';

  constructor(private authService: AuthServiceService, private router: Router) {}

  onLogin() {
    this.authService.login(this.email, this.password).subscribe({
      next: (user) => {
        console.log('Login success', user);
        this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        alert('Invalid credentials');
      }
    });
  }
}