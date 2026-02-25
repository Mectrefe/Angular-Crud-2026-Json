import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  template: `
<nav class="navbar navbar-dark bg-dark px-3">
  <span class="navbar-brand">Sistema</span>
  <button class="btn btn-danger" (click)="logout()">Sair</button>
</nav>
`
})
export class MenuComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
