import { Routes } from '@angular/router';
import { ViewComponent } from './components/employee-management/view/view.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { CreateEditComponent } from './components/employee-management/create-edit/create-edit.component';
import { LoginComponent } from './components/account/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { authLogOutGuard } from './guards/auth-log-out.guard';
import { authGuard } from './guards/auth.guard';
import { FacebookCallbackComponent } from './components/callback/facebook-callback/facebook-callback.component';
import { GoogleCallbackComponent } from './components/callback/google-callback/google-callback.component';
import { GithubCallbackComponent } from './components/callback/github-callback/github-callback.component';
import { LogoutComponent } from './components/account/logout/logout.component';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' }, // Default route    
    { path: 'home', component: HomeComponent , canActivate: [authGuard] }, // Add a Home component for the redirected path
    { path: 'facebook/callback', component: FacebookCallbackComponent }, // Login route
    { path: 'google/callback', component: GoogleCallbackComponent }, // Login route
    { path: 'github/callback', component: GithubCallbackComponent }, // Login route
    { path: 'login', component: LoginComponent, canActivate: [authLogOutGuard] }, // Route for the Login component
    { path: 'empl-view', component: ViewComponent, canActivate: [authGuard] },
    { path: 'empl-cr-edit', component: CreateEditComponent, canActivate: [authGuard] },
    { path: 'logout', component: LogoutComponent }, // Login route
    { path: '**', component: NotFoundComponent, canActivate: [authGuard]  } // Wildcard route for 404
];
