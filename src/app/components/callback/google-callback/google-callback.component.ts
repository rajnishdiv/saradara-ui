import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-google-callback',
  imports: [],
  template: `
    <p>
      google-callback works!
    </p>
  `,
  styles: ``
})
export class GoogleCallbackComponent implements OnInit {
  responseAny: any;
  constructor(private route: ActivatedRoute, private router: Router, private httpClinet: HttpClient, private authService: AuthService) { }

  ngOnInit() {
    const code = this.route.snapshot.queryParamMap.get('code');
    if (code) {
      // Send the code to the backend
      this.sendAuthCodeToBackend(code);
    } else {
      // Handle error or redirect
      this.router.navigate(['/']);
    }
  }

  sendAuthCodeToBackend(code: string) {
    // Call your backend API to exchange code for tokens
    console.log('Auth Code:', code);
    let payload = {
      "username": code,
      "password": "string",
      "channelId": 0,
      "authenticated": true
    }
    this.authService.login(payload, "google").subscribe(
      (response) => {
        // Ensure headers are defined before trying to access them
        const token = response.headers ? response.headers.get('access-token') : '';
        const username = response.headers ? response.headers.get('username') : '';;
        if (token) {
          localStorage.setItem('access-token', token);
          localStorage.setItem('username', username);
          //  this.router.navigate(['/']); 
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