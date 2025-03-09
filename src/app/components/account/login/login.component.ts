import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  @Output() loginSuccess = new EventEmitter<void>();
  loginForm: FormGroup;


  constructor(private router: Router, private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      channelId: [0],
      authenticated: [true],
    });

  }

  onLoginDb() {
    if (this.loginForm.valid) {

      this.authService.login(this.loginForm.value, "dblogin").subscribe(
        (response) => {
          // Ensure headers are defined before trying to access them
          const token = response.headers ? response.headers.get('access-token') : '';
          const username = this.loginForm.value.username;
          if (token) {
            localStorage.setItem('access-token', token);
            localStorage.setItem('username', username);
            // this.router.navigate(['/']);
            window.location.reload();
          } else {
            console.error('Token not found in headers');
          }
        },
        (error) => {
          console.error('Login failed:', error);
        }
      );

    }
  }
  onLoginFacebook() {
   
    this.authService.loginWithFacebook();
  }
  onLoginGoogle() {
    this.authService.loginWithGoogle();
  }
  onLoginGithub() {
  }
}
