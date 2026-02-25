import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AlertService } from '../../services/alert.service';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register.component',
  imports: [FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  email = '';
  password = '';
  name = '';
  
    constructor(
    private auth: AuthService,
    private router: Router,
    private alert: AlertService,
  ) {}

register() {
  if (!this.name || !this.email || !this.password) {
    this.alert.show('Preencha todos os campos!', 'warning');
    return;
  }

  // 🔍 Verifica se email já existe
  this.auth.checkEmailExists(this.email).subscribe({
    next: (res) => {
      if (res.length > 0) {
        // 🚫 Já existe
        this.alert.show('Este email já está cadastrado!', 'danger');
        alert('Este email já está cadastrado!');
        return;
      }

      // ✅ Pode cadastrar
      this.auth.register({
        name: this.name,
        email: this.email,
        password: this.password
      }).subscribe({
        next: () => {
          this.alert.show('Usuário cadastrado com sucesso!', 'success');
          this.router.navigate(['/']);
        },
        error: () => {
          this.alert.show('Erro ao cadastrar usuário!', 'danger');
          
        }
      });
    },
    error: () => {
      this.alert.show('Erro ao verificar email!', 'danger');
    }
  });
}

  
}

