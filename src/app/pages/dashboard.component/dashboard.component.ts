import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard.component',
  imports: [ RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})

export class DashboardComponent  {
  constructor(private router: Router){
}
  logout() {
  localStorage.removeItem('user');
  this.router.navigate(['/']);
}

}
