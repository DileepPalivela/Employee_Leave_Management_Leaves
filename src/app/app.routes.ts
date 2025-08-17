import { Routes } from '@angular/router';

// Admin components
import { LoginComponent as AdminLoginComponent } from './features/admin/login/login.component';
import { DashboardComponent as AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';

// Employee components
import { LoginComponent as EmployeeLoginComponent } from './features/employee/login/login.component';
import { DashboardComponent as EmployeeDashboardComponent } from './features/employee/dashboard/dashboard.component';

// Manager components
import { LoginComponent as ManagerLoginComponent } from './features/manager/login/login.component';
import { DashboardComponent as ManagerDashboardComponent } from './features/manager/dashboard/dashboard.component';

export const routes: Routes = [
  // Admin routes
  { path: 'admin/login', component: AdminLoginComponent, 
    data: { role: 'admin' } },
  { path: 'admin/dashboard', component: AdminDashboardComponent, data: { role: 'admin' } },

  // Employee routes
  { path: 'employee/login', component: EmployeeLoginComponent, data: { role: 'employee' } },
  { path: 'employee/dashboard', component: EmployeeDashboardComponent, data: { role: 'employee' } },

  // Manager routes
  { path: 'manager/login', component: ManagerLoginComponent, data: { role: 'manager' } },
  { path: 'manager/dashboard', component: ManagerDashboardComponent, data: { role: 'manager' } },

  // Default redirect
  { path: '', redirectTo: 'employee/login', pathMatch: 'full' }
];
