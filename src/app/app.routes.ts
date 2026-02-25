import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard-guard';
import { DashboardComponent } from './pages/dashboard.component/dashboard.component';
import { LoginComponent } from './pages/login.component/login.component';
import { RegisterComponent } from './pages/register.component/register.component';


export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }
];
