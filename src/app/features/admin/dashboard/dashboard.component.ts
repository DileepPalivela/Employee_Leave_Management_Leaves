import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AuthServiceService } from '../../../auth.service.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule,FormsModule,CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  managerEmail: string | null = null;
  newPassword = '';
  successMessage = '';
   adminName: string = '';
  constructor(private auth: AuthServiceService, private router: Router) {}

  ngOnInit(): void {
    const userInfo = this.auth.getUserDetails();
  if (userInfo?.name) {
      this.adminName = userInfo.name;
   console.log('Decoded user:', this.adminName);
  }
    if (!this.auth.isLoggedIn()) {
      alert('You are not logged in. Please login again.');
      this.router.navigate(['/admin/login']); 
      return;
    }
    this.managerEmail = this.auth.getEmailFromToken();
  }

  changePassword(): void {
    if (!this.newPassword.trim()) {
      alert('Please enter a new password');
      return;
    }

    this.auth.updatePassword(this.newPassword).subscribe({
      next: (res) => {
        // backend returns plain text "Password updated successfully"
        this.successMessage = typeof res === 'string' ? res : 'Password updated successfully!';
        this.newPassword = '';
      },
      error: (err) => {
        console.error('Error from API:', err);
        const msg = (err?.error && typeof err.error === 'string') ? err.error : 'Error updating password';
        alert(msg);
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/Home']); // adjust route if different
  }
}