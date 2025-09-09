import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent,CommonModule,FooterComponent,RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  constructor(private router: Router) {}

  isPublicRoute(): boolean {
    return this.router.url.startsWith('/home') ||
           this.router.url.startsWith('/register') ||
           this.router.url.includes('login');
  }

  isAdminRoute(): boolean {
    return this.router.url.startsWith('/admin');
  }

  isEmployeeRoute(): boolean {
    return this.router.url.startsWith('/employee');
  }

  isManagerRoute(): boolean {
    return this.router.url.startsWith('/manager');
  }
}