import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthServiceService } from '../../../auth.service.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule,FormsModule,],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 email = '';
password = '';

  constructor(private authService: AuthServiceService, private router: Router) {}

  onLogin() {
    this.authService.login(this.email, this.password).subscribe({
  next: (res: any) => {
    console.log('Login success:', res);
    // Assuming backend sends { token: "..." }
    localStorage.setItem('token', res.token);
    alert('Login successful');
    this.router.navigate(['/dashboard']);
  },
  error: (err) => {
    console.error('Login failed:', err);
    alert(err?.error || 'Invalid credentials');
  }
});
  }
  
}