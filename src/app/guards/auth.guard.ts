import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../Services/userservice/user.service';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const userService = inject(UserService);

  const token = localStorage.getItem('token');
  const user = userService.getUser();

  if (token && user) {

    if (state.url === '/' || state.url === '/login') {
      return router.parseUrl(`/home/${user.city}`);
    }

    return true;
  }

  if (state.url !== '/login') {
    return router.parseUrl('/login');
  }

  return true;
};