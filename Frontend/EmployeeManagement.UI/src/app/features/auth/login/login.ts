import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup,FormControl,Validators } from '@angular/forms';
import { AuthService} from '../../../services/auth.service';
import {inject} from '@angular/core';
import { LoginRequest } from '../../../models/login-request';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = 'Employee Management System';
  private authService = inject(AuthService);
  private router = inject(Router);

  login() {
    if (this.loginForm.invalid) {
        return;
    }
    const request :LoginRequest = {
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!
    }
    
    this.authService.login(request).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        localStorage.setItem('token', response.token);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Login failed:', error);
      }
    });
  }

  logout(): void {
    localStorage.removeItem('token');
  }
  
  get email() {
    return this.loginForm.get('email');
  }

  get password() {
      return this.loginForm.get('password');
  }

  loginForm = new FormGroup({
    email: new FormControl('',[
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('',[
      Validators.required,
      Validators.minLength(6)
    ])
  }); 

 
}
