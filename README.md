🧱 1️⃣ Criar projeto
npm install -g @angular/cli
ng new sistema-login --standalone --routing --style=css
cd sistema-login


Instalar:

npm install bootstrap
npm install json-server


Adicionar Bootstrap no angular.json:

"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
]

🗄️ 2️⃣ Backend fake

Criar db.json:

{
  "users": []
}


Rodar:

npx json-server --watch db.json --port 3000

🧩 3️⃣ Criar estrutura
ng g component pages/login.component
ng g component pages/register.component
ng g component pages/dashboard.component
ng g component components/menu.component
ng g component components/alert.component
ng g service services/auth.service
ng g service services/alert.service
ng g guard guards/auth.guard



🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /Services
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Sistema de ALERTA tipo “spam” (caseiro)
4️⃣ services/alert.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlertService {
  private alertSubject = new BehaviorSubject<any>(null);
  alert$ = this.alertSubject.asObservable();

  show(message: string, type: 'success' | 'danger' | 'warning' = 'success') {
    this.alertSubject.next({ message, type });

    setTimeout(() => {
      this.clear();
    }, 3000);
  }

  clear() {
    this.alertSubject.next(null);
  }
}


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
AuthService
🔐 5️⃣ service services/auth.service

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  api = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.get<any[]>(`${this.api}?email=${email}&password=${password}`);
  }

  register(user: any) {
    return this.http.post(this.api, user);
  }

  logout() {
    localStorage.removeItem('user');
  }

  isLogged() {
    return !!localStorage.getItem('user');
  }

  checkEmailExists(email: string) {
  return this.http.get<any[]>(`${this.api}?email=${email}`);
  }
}


🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /Components
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
4️⃣ components/alert/alert.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="toast-container position-fixed top-0 end-0 p-3" style="z-index:9999">
  <div *ngIf="alert" class="toast show align-items-center text-bg-{{alert.type}} border-0">
    <div class="d-flex">
      <div class="toast-body">
        {{alert.message}}
      </div>
    </div>
  </div>
</div>
`
})
export class AlertComponent {
  alert: any;

  constructor(private alertService: AlertService) {
    this.alertService.alert$.subscribe(a => this.alert = a);
  }
}


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Menu
6️⃣ menu.component.ts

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


🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /Guards
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Guard
6️⃣ guards/auth.guard

import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  return !!localStorage.getItem('user');
};


🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /Main (App)
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
4️⃣ app.html:

<app-alert></app-alert>
<router-outlet></router-outlet>


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Rotas
6️⃣ app.routes.ts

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


🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /Pages
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Dashboard
6️⃣ pages/dashboard.component.ts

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

   nomeUsuario: any;
  constructor(private router: Router){
    localStorage.getItem('user');
    console.log(localStorage.getItem('nomeUsuario'));
    this.nomeUsuario = localStorage.getItem('nomeUsuario');
}
  logout() {
  localStorage.removeItem('user');
  this.router.navigate(['/']);
}
}


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
6️⃣ pages/dashboard.component.html

<!-- MENU SUPERIOR -->
<nav class="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
  <span class="navbar-brand fw-semibold">Meu Sistema</span>

  <div class="ms-auto d-flex align-items-center gap-3">
    <!-- Email fixo -->
    <span class="text-light small">
      Olá, {{this.nomeUsuario}} !!
    </span>

    <!-- Botão sair -->
    <button class="btn btn-outline-danger btn-sm" (click)="logout()">
      Sair
    </button>
  </div>
</nav>

<!-- CONTEÚDO -->
<div class="container-fluid p-4">

  <!-- Header -->
  <div class="card shadow-sm border-0 mb-4">
    <div class="card-body d-flex justify-content-between align-items-center">
      <div>
        <h4 class="mb-0">Dashboard</h4>
        <small class="text-muted">Bem-vindo ao sistema</small>
      </div>

      <div class="text-end">
        <div class="fw-semibold">Usuário logado:</div>
        <div class="badge bg-primary fs-6">
          {{this.nomeUsuario}}
        </div>
      </div>
    </div>
  </div>

  <!-- Cards -->
  <div class="row g-4">

    <div class="col-md-4">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body">
          <h5 class="card-title">📊 Resumo</h5>
          <p class="text-muted mb-0">
            Área para informações gerais do sistema.
          </p>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body">
          <h5 class="card-title">👤 Perfil</h5>
          <p class="text-muted mb-0">
            Área futura para dados do usuário.
          </p>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body">
          <h5 class="card-title">⚙️ Configurações</h5>
          <p class="text-muted mb-0">
            Configurações gerais do sistema.
          </p>
        </div>
      </div>
    </div>
  </div>

  <!-- Área principal -->
  <div class="row mt-4">
    <div class="col-12">
      <div class="card shadow-sm border-0">
        <div class="card-body">
          <h5>📌 Área principal</h5>
          <p class="text-muted mb-0">
            Aqui você pode colocar tabelas, gráficos, formulários, etc.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>



🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Login
6️⃣ pages/login.component.ts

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


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
6️⃣ pages/login.component.html

<div class="container vh-100 d-flex justify-content-center align-items-center">
  <div class="row w-100 justify-content-center">
    <div class="col-12 col-md-5 col-lg-4">
      
      <div class="card shadow-lg border-0 rounded-4">
        <div class="card-body p-4">

          <h3 class="text-center mb-1">Bem-vindo 👋</h3>
          <p class="text-center text-muted mb-4">Faça login para continuar</p>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              type="email"
              class="form-control form-control-lg"
              placeholder="Digite seu email"
              [(ngModel)]="email"
            />
          </div>

          <div class="mb-4">
            <label class="form-label">Senha</label>
            <input
              type="password"
              class="form-control form-control-lg"
              placeholder="Digite sua senha"
              [(ngModel)]="password"
            />
          </div>

          <button class="btn btn-primary btn-lg w-100 mb-3" (click)="login()">
            Entrar
          </button>

          <div class="text-center">
            <span class="text-muted">Não tem conta?</span>
            <a routerLink="/register" class="fw-semibold ms-1">
              Criar conta
            </a>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Registro
6️⃣ pages/register.component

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


🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
6️⃣ pages/register.component.html

<div class="container vh-100 d-flex justify-content-center align-items-center">
  <div class="row w-100 justify-content-center">
    <div class="col-12 col-md-6 col-lg-5">

      <div class="card shadow-lg border-0 rounded-4">
        <div class="card-body p-4">

          <h3 class="text-center mb-1">Criar conta 🚀</h3>
          <p class="text-center text-muted mb-4">Preencha os dados abaixo</p>

          <div class="mb-3">
            <label class="form-label">Nome</label>
            <input
              type="text"
              class="form-control form-control-lg"
              placeholder="Digite seu nome"
              [(ngModel)]="name"
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              type="email"
              class="form-control form-control-lg"
              placeholder="Digite seu email"
              [(ngModel)]="email"
            />
          </div>

          <div class="mb-4">
            <label class="form-label">Senha</label>
            <input
              type="password"
              class="form-control form-control-lg"
              placeholder="Crie uma senha"
              [(ngModel)]="password"
            />
          </div>

          <button class="btn btn-success btn-lg w-100 mb-3" (click)="register()">
            Criar conta
          </button>

          <div class="text-center">
            <a routerLink="/" class="text-decoration-none">
              ← Voltar para login
            </a>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>



🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹🔹 /TROLLLLL Importante!!!!
🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨🚨
Lembrar de adicionar import no app/app.ts               
imports: [RouterOutlet, AlertComponent], 



Rodar
6️⃣ npx json-server --watch db.json --port 3000
6️⃣ ng serve

✅ Resultado

✔ Alertas tipo spam no canto da tela
✔ Sem toastr
✔ Login / Cadastro
✔ Proteção de rota
✔ Menu + logout
✔ json-server funcionando
