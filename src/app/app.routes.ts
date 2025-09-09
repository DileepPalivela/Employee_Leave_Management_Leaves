import { Routes } from '@angular/router';

// Admin
import { LoginComponent as AdminLoginComponent } from './features/admin/login/login.component';
import { DashboardComponent as AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';

// Employee
import { LoginComponent as EmployeeLoginComponent } from './features/employee/login/login.component';
import { DashboardComponent as EmployeeDashboardComponent } from './features/employee/dashboard/dashboard.component';

// Manager
import { LoginComponent as ManagerLoginComponent } from './features/manager/login/login.component';
import { DashboardComponent as ManagerDashboardComponent } from './features/manager/dashboard/dashboard.component';

// Shared
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';

export const routes: Routes = [
  // Public (login/register only) → no header/footer
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      
      { path: 'register', component: RegisterComponent }
    ]
  },

  // Main layout → only for home page (header + footer)
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
       { path: 'admin/login', component: AdminLoginComponent },
      { path: 'employee/login', component: EmployeeLoginComponent },
      { path: 'manager/login', component: ManagerLoginComponent },
     
    ]
  },

  // Admin/Employee/Manager dashboards → standalone (no MainLayout)
  { path: 'admin/dashboard', component: AdminDashboardComponent },
  { path: 'employee/dashboard', component: EmployeeDashboardComponent },
  { path: 'manager/dashboard', component: ManagerDashboardComponent },

  // Redirects
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];
