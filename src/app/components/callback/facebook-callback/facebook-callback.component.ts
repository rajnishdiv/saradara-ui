import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-facebook-callback',
  standalone: true,
  imports: [RouterModule],
  template: `
    <p>
      Processing .....
    </p>
  `,
  styles: ``
})
export class FacebookCallbackComponent implements OnInit {
  responseAny: any;
  constructor(private route: ActivatedRoute, private router: Router, private authService: AuthService) {

  }

  ngOnInit() {

    console.log('FacebookCallbackComponent initialized');
    const code = this.route.snapshot.queryParamMap.get('code');
    console.log('Code:', code);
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
    this.authService.login(payload, "facebook").subscribe(
      (response) => {
        // Ensure headers are defined before trying to access them
        const token = response.headers ? response.headers.get('access-token') : '';
        const username = response.headers ? response.headers.get('username') : '';;
        if (token) {
          localStorage.setItem('access-token', token);
          localStorage.setItem('username', username);
          // Update login state and navigate
          this.authService.updateLoginState(true);
          this.router.navigate(['/']);
          window.location.href = '/';
         
          // this.router.navigate(['/']);
          // window.location.reload();
          // this.router.navigateByUrl('/home', { skipLocationChange: true }).then(() => {

          //   window.location.reload();
          //   this.router.navigate(['/']);
          // });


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