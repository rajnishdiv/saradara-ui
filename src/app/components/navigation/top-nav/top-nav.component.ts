import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SideNavComponent } from '../side-nav/side-nav.component';
import { Router } from '@angular/router';
import { NavigationService } from '../../../services/navigation.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-top-nav',
  imports: [SideNavComponent, CommonModule],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.css'
})
export class TopNavComponent {
  // isLoggedIn: boolean = false;

  // constructor(private router: Router, private navigationService: NavigationService, 
  //   private cdr: ChangeDetectorRef, private authService: AuthService) { }

  // ngOnInit(): void {
  //   debugger;
  //   this.authService.isLoggedIn$.subscribe((status) => {
  //     debugger
  //     console.log('Login status:', status);
  //     this.isLoggedIn = status;
  //     this.cdr.detectChanges(); // Update template
  //   });

  //   this.authService.checkLogin(); // Initial check

  //   // Initialize the navigation service
  //   this.navigationService.initialize();
  // }
}