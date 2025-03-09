import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const token = localStorage.getItem('access-token');

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const decoded: any = jwtDecode(token);
    const isTokenExpired = decoded.exp < Date.now() / 1000;

    if (isTokenExpired) {
      console.error('Token expired');
      router.navigate(['/login']);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Invalid token:', error);
    router.navigate(['/login']);
    return false;
  }
};
