import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavigationService } from './services/navigation.service';
import { TopNavComponent } from './components/navigation/top-nav/top-nav.component';
import { LoginComponent } from './components/account/login/login.component';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopNavComponent, CommonModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  isLoggedIn: boolean = false;

  constructor(private navigationService: NavigationService,  private cdr: ChangeDetectorRef, private authService: AuthService) { }

  ngOnInit(): void {
   // debugger;
    this.authService.isLoggedIn$.subscribe((status) => {
     // debugger
      console.log('Login status:', status);
      this.isLoggedIn = status;
      this.cdr.detectChanges(); // Update template
    });

    this.authService.checkLogin(); // Initial check

    // Initialize the navigation service
    this.navigationService.initialize();
  }

  // onLogin() {
  //   this.isLoggedIn = true;
  //   // localStorage.setItem('access-token', 'your-token'); // Replace 'your-token' with the actual token
  //   // localStorage.setItem('isLoggedIn', 'true'); // Update localStorage
  //   window.location.reload(); // Reload the application to reflect login state
  // }
}