import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent implements OnInit {
  constructor(private router: Router,private authService: AuthService) { }
  ngOnInit(): void {
    this.authService.logout(); // Update login state
    // this.authService.updateLoginState(true);
    // this.router.navigate(['/']);
    window.location.href = '/';
    // this.router.navigate(['/']); // Navigate to the home page
    // window.location.reload(); // Reload the application to reflect login state
  }
}
