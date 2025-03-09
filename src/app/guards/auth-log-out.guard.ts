import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const authLogOutGuard: CanActivateFn = () => {
  // debugger
  const router = inject(Router);
  const token = localStorage.getItem('access-token');

  // If token exists, check its validity
  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      const isTokenExpired = decoded.exp < Date.now() / 1000;

      // If token is valid and not expired, redirect to home or dashboard
      if (!isTokenExpired) {
        router.navigate(['/']); // Change to your post-login route
        return false;
      }
    } catch (error) {
      console.error('Invalid token:', error);
      // Cleanup invalid token
      localStorage.removeItem('access-token');
    }
  }

  // Allow navigation to login if no token or token is invalid/expired
  return true;
};
