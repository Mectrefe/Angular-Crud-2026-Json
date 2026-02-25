import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private alert: AlertService,
  ) {}

login() {
  
  if (!this.email || !this.password) {
    this.alert.show('Preencha todos os campos!', 'warning');
    return;
  }

  this.auth.login(this.email, this.password).subscribe({
    next: (res) => {
      if (res && res.length > 0) {
        localStorage.setItem('user', JSON.stringify(res[0]));
        this.alert.show('Login realizado com sucesso!', 'success');
        this.router.navigate(['/dashboard']);
        console.log(this.email);
      } else {
        this.alert.show('Usuário ou senha inválidos!', 'danger');
        alert('Usuário ou senha inválidos!');
        console.log('us/senha inválida')
      }
    },
    error: () => {
      this.alert.show('Erro ao conectar com o servidor!', 'danger');
      console.log(123)
    }
  });
}
}
