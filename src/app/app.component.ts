import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { CommonModule } from '@angular/common';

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
    const publicRoutes = [
      '/Home',
      '/register',
      '/admin/login',
      '/employee/login',
      '/manager/login'
    ];
    return publicRoutes.includes(this.router.url);
  }

  isAdminRoute(): boolean {
    return this.router.url.startsWith('/admin/dashboard');
  }

  isEmployeeRoute(): boolean {
    return this.router.url.startsWith('/employee/dashboard');
  }

  isManagerRoute(): boolean {
    return this.router.url.startsWith('/manager/dashboard');
  }
}